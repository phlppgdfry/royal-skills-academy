import { z } from "zod";
import { LESSON_ID, QUIZ_ID, SCENARIO_ID, questions } from "../content/catalog";
import { validScenarioPath } from "../content/scenario";

export const STORAGE_KEY = "royal-skills.progress.v1";
export const MAX_IMPORT_BYTES = 1_000_000;
const id = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/);
const timestamp = z.iso.datetime();
const text = z.string().max(4000);
const base = {
  id,
  entityId: id,
  occurredAt: timestamp,
  localDate: z.iso.date(),
  awardKey: z.string().max(150).optional(),
};
const read = z
  .object({
    ...base,
    type: z.literal("lesson-read"),
    payload: z.object({}).strict(),
  })
  .strict();
const quiz = z
  .object({
    ...base,
    type: z.literal("quiz-submitted"),
    payload: z
      .object({
        questionIds: z.array(id).min(1).max(100),
        chosenOptionIds: z.array(id).min(1).max(100),
        correctCount: z.number().int().min(0).max(100),
        totalCount: z.number().int().min(1).max(100),
        contentVersion: z.number().int().positive(),
      })
      .strict(),
  })
  .strict();
const completed = z
  .object({
    ...base,
    type: z.literal("scenario-completed"),
    payload: z
      .object({
        reflection: text.refine(
          (value) => value.trim().length > 0,
          "Een reflectie is nodig.",
        ),
        path: z.array(z.object({ nodeId: id, choiceId: id }).strict()).max(50),
      })
      .strict(),
  })
  .strict();
const reflection = z
  .object({
    ...base,
    type: z.literal("reflection-saved"),
    payload: z.object({ text }).strict(),
  })
  .strict();

export const eventSchema = z
  .discriminatedUnion("type", [read, quiz, completed, reflection])
  .superRefine((event, ctx) => {
    if (event.type === "quiz-submitted") {
      const p = event.payload;
      if (
        p.questionIds.length !== p.chosenOptionIds.length ||
        p.totalCount !== p.questionIds.length ||
        p.correctCount > p.totalCount
      ) {
        ctx.addIssue({
          code: "custom",
          message: "De quizgegevens zijn inconsistent.",
        });
      }
      if (event.entityId === QUIZ_ID) {
        const actual = questions.filter(
          (question, i) => question.correctOptionId === p.chosenOptionIds[i],
        ).length;
        if (
          p.totalCount !== questions.length ||
          p.correctCount !== actual ||
          !questions.every(
            (q, i) =>
              q.id === p.questionIds[i] &&
              q.options.some((option) => option.id === p.chosenOptionIds[i]),
          )
        ) {
          ctx.addIssue({
            code: "custom",
            message: "De antwoorden of score van Q01 zijn ongeldig.",
          });
        }
      }
    }
    if (
      event.type === "scenario-completed" &&
      event.entityId === SCENARIO_ID &&
      !validScenarioPath(event.payload.path)
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Het scenariopad is onvolledig of ongeldig.",
      });
    }
  });

const noteSchema = z
  .object({ id, entityId: id, text, updatedAt: timestamp })
  .strict();
const ventureSchema = z
  .object({
    id,
    name: z.string().min(1).max(100),
    model: text,
    customerHypothesis: text,
    currentProblem: text,
    baselineMetrics: z.record(
      z.string().max(100),
      z.number().finite().nullable(),
    ),
  })
  .strict();
const evidenceSchema = z
  .object({
    id,
    ventureId: id,
    missionId: id,
    kind: z.enum(["practice", "real"]),
    observation: text,
    interpretation: text,
    nextStep: text,
    reviewStatus: z.enum(["self-reported", "reviewed"]),
    createdAt: timestamp,
  })
  .strict();

export const progressSchema = z
  .object({
    schemaVersion: z.literal(1),
    profile: z
      .object({
        locale: z.literal("nl-BE"),
        timezone: z.literal("Europe/Brussels"),
        activeVentureId: id.nullable(),
      })
      .strict(),
    events: z.array(eventSchema).max(10000),
    notes: z.array(noteSchema).max(500),
    ventures: z.array(ventureSchema).max(50),
    evidence: z.array(evidenceSchema).max(1000),
  })
  .strict()
  .superRefine((data, ctx) => {
    for (const key of ["events", "notes", "ventures", "evidence"] as const) {
      if (new Set(data[key].map((item) => item.id)).size !== data[key].length)
        ctx.addIssue({ code: "custom", message: `Dubbele IDs in ${key}.` });
    }
  });

export type Progress = z.infer<typeof progressSchema>;
export type ProgressEvent = z.infer<typeof eventSchema>;
export const exportSchema = z
  .object({
    app: z.literal("royal-skills-academy"),
    formatVersion: z.literal(1),
    exportedAt: timestamp,
    progress: progressSchema,
  })
  .strict();

export function emptyProgress(): Progress {
  return {
    schemaVersion: 1,
    profile: {
      locale: "nl-BE",
      timezone: "Europe/Brussels",
      activeVentureId: null,
    },
    events: [],
    notes: [],
    ventures: [],
    evidence: [],
  };
}

export function parseImport(raw: string): Progress {
  if (new TextEncoder().encode(raw).byteLength > MAX_IMPORT_BYTES)
    throw new Error("Het bestand is groter dan 1 MB.");
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    throw new Error(
      "Dit bestand bevat geen geldige JSON. Je huidige gegevens blijven behouden.",
    );
  }
  const result = exportSchema.safeParse(value);
  if (!result.success)
    throw new Error(
      "Dit bestand heeft een onbekende versie of ongeldige gegevens. Gebruik een originele Academy-export (versie 1).",
    );
  return result.data.progress;
}

export function createExport(progress: Progress) {
  return {
    app: "royal-skills-academy",
    formatVersion: 1,
    exportedAt: new Date().toISOString(),
    progress: progressSchema.parse(progress),
  };
}

export function orphanedIds(progress: Progress) {
  const known = new Set([LESSON_ID, QUIZ_ID, SCENARIO_ID]);
  return [
    ...new Set(
      progress.events
        .map((event) => event.entityId)
        .filter((value) => !known.has(value)),
    ),
  ];
}
