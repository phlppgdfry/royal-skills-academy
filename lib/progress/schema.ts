import { parseMastery, validMastery, masteryHistoryErrors } from "../mastery/records";
import { parseGuidance, validGuidance } from "../guidance/notes";
import { scenarioRubric } from "../content/scenario-catalog";
import { parseCapital, validCapital } from "../capital/drafts";
import {
  parseLeadership,
  validLeadership,
  leadershipHistoryErrors,
} from "../leadership/journal";
import { parseWorkshop, validWorkshop } from "../leverage/workshop";
import { parseFinanceNote, validFinanceNote } from "../finance/draft";
import { parseProductNote, validProductNote } from "../product/drafts";
import { productHistoryErrors } from "../product/history";
import { z } from "zod";
import { draftSchema } from "./drafts";
import { validateMarketingNote, parseMarketingNote } from "../marketing/drafts";
import { validScenarioPath } from "../content/scenario";
import {
  registry,
  getQuestion,
  getQuiz,
  getExam,
  contentEntityIds,
} from "../content/registry";
import { isoWeek } from "./calendar";

export const STORAGE_KEY = "royal-skills.progress.v1";
export const MAX_IMPORT_BYTES = 1_000_000;
const id = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/);
const timestamp = z.iso.datetime();
const text = z.string().max(4000);
const requiredText = text.refine(
  (value) => value.trim().length > 0,
  "Vul dit veld in.",
);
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
        practice: z
          .object({
            ventureId: id.nullable(),
            preparation: z.string().trim().min(1).max(1000),
            reviewMode: z.literal("self-review"),
            criteria: z
              .array(
                z
                  .object({
                    id,
                    score: z.number().int().min(0).max(4),
                    evidence: z.string().trim().min(1).max(400),
                  })
                  .strict(),
              )
              .length(3),
          })
          .strict()
          .optional(),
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

const reviewed = z
  .object({
    ...base,
    type: z.literal("review-answered"),
    payload: z
      .object({ questionId: id, chosenOptionId: id, correct: z.boolean() })
      .strict(),
  })
  .strict();
const submitted = z
  .object({
    ...base,
    type: z.literal("evidence-submitted"),
    payload: z.object({ evidenceId: id }).strict(),
  })
  .strict();
const weekly = z
  .object({
    ...base,
    type: z.literal("weekly-review-submitted"),
    payload: z
      .object({
        ventureId: id,
        week: z.string().regex(/^\d{4}-W\d{2}$/),
        observation: requiredText,
        decision: requiredText,
        nextStep: requiredText,
      })
      .strict(),
  })
  .strict();
const examined = z
  .object({
    ...base,
    type: z.literal("exam-submitted"),
    payload: z
      .object({
        questionIds: z.array(id).min(1).max(100),
        chosenOptionIds: z.array(id).min(1).max(100),
        correctCount: z.number().int().min(0).max(100),
        totalCount: z.number().int().min(1).max(100),
        contentVersion: z.number().int().positive(),
        practical: z
          .object({
            caseId: id,
            reviewMode: z.literal("self-review"),
            response: requiredText,
            revision: requiredText,
            criteria: z
              .array(
                z
                  .object({
                    id,
                    score: z.number().int().min(0).max(4),
                    evidence: requiredText,
                  })
                  .strict(),
              )
              .length(5),
          })
          .strict()
          .optional(),
      })
      .strict(),
  })
  .strict();

export const eventSchema = z
  .discriminatedUnion("type", [
    read,
    quiz,
    completed,
    reflection,
    reviewed,
    submitted,
    weekly,
    examined,
  ])
  .superRefine((event, ctx) => {
    if (event.type === "quiz-submitted" || event.type === "exam-submitted") {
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
      const entry =
        event.type === "quiz-submitted"
          ? getQuiz(event.entityId)
          : getExam(event.entityId);
      if (entry && p.contentVersion === entry.contentVersion) {
        const valid =
          entry.questionIds.length === p.totalCount &&
          entry.questionIds.every(
            (qid, i) =>
              qid === p.questionIds[i] &&
              getQuestion(qid)?.options.some(
                (o) => o.id === p.chosenOptionIds[i],
              ),
          );
        const actual = entry.questionIds.filter(
          (qid, i) =>
            getQuestion(qid)?.correctOptionId === p.chosenOptionIds[i],
        ).length;
        if (!valid || actual !== p.correctCount)
          ctx.addIssue({
            code: "custom",
            message: "De antwoorden of score zijn ongeldig.",
          });
      }
    }
    if (event.type === "exam-submitted" && event.payload.practical) {
      const exam = getExam(event.entityId),
        p = event.payload.practical;
      if (
        exam &&
        (p.caseId !== exam.caseId ||
          new Set(p.criteria.map((c) => c.id)).size !== exam.rubric.length ||
          !exam.rubric.every((c) => p.criteria.some((r) => r.id === c.id)))
      )
        ctx.addIssue({
          code: "custom",
          message: "De examencase of rubric klopt niet.",
        });
    }
    if (
      event.type === "reflection-saved" &&
      event.entityId.startsWith("marketing-lab:") &&
      !validateMarketingNote(event.entityId, event.payload.text)
    )
      ctx.addIssue({
        code: "custom",
        message:
          "Het marketingwerkblad is ongeldig of hoort bij een andere context.",
      });
    if (
      event.type === "reflection-saved" &&
      event.entityId.startsWith("product-lab:") &&
      !validProductNote(event.entityId, event.payload.text)
    )
      ctx.addIssue({
        code: "custom",
        message: "Ongeldig gestructureerd productwerkblad.",
      });
    if (
      event.type === "reflection-saved" &&
      event.entityId.startsWith("finance-lab:") &&
      !validFinanceNote(event.entityId, event.payload.text)
    )
      ctx.addIssue({
        code: "custom",
        message: "Ongeldig gestructureerd financieel rekenblad.",
      });
    if (
      event.type === "reflection-saved" &&
      event.entityId.startsWith("systems-lab:") &&
      !validWorkshop(event.entityId, event.payload.text)
    )
      ctx.addIssue({
        code: "custom",
        message: "Ongeldig gestructureerd systemenwerkblad.",
      });
    if (
      event.type === "reflection-saved" &&
      event.entityId.startsWith("leadership-lab:") &&
      !validLeadership(event.entityId, event.payload.text)
    )
      ctx.addIssue({
        code: "custom",
        message: "Ongeldig gestructureerd leiderschapswerkblad.",
      });
    if (
      event.type === "reflection-saved" &&
      event.entityId.startsWith("capital-lab:") &&
      !validCapital(event.entityId, event.payload.text)
    )
      ctx.addIssue({
        code: "custom",
        message: "Ongeldig gestructureerd allocatiewerkblad.",
      });
    if (
      event.type === "reflection-saved" &&
      event.entityId.startsWith("guidance:") &&
      !validGuidance(event.entityId, event.payload.text)
    )
      ctx.addIssue({
        code: "custom",
        message: "Ongeldige begeleide reflectie of weekbrief.",
      });
    if (event.type === "reflection-saved" && event.entityId.startsWith("mastery:") && !validMastery(event.entityId, event.payload.text))
      ctx.addIssue({ code: "custom", message: "Ongeldige capstone of arenavastlegging." });
    if (event.type === "scenario-completed" && event.payload.practice) {
      const s = registry.scenarios.find((s) => s.id === event.entityId);
      const criteria = event.payload.practice.criteria;
      if (
        !s ||
        new Set(criteria.map((c) => c.id)).size !== 3 ||
        !scenarioRubric(s).every((c) => criteria.some((r) => r.id === c.id))
      )
        ctx.addIssue({
          code: "custom",
          message:
            "Zelfreview verwijst naar onbekend scenario of verkeerde criteria.",
        });
    }
    if (event.type === "review-answered") {
      const concept = registry.concepts.find((c) => c.id === event.entityId);
      if (concept) {
        const question = getQuestion(event.payload.questionId);
        if (
          !concept.reviewQuestionIds.includes(event.payload.questionId) ||
          !question?.options.some(
            (o) => o.id === event.payload.chosenOptionId,
          ) ||
          event.payload.correct !==
            (question?.correctOptionId === event.payload.chosenOptionId)
        )
          ctx.addIssue({
            code: "custom",
            message: "De herhaalvraag of uitkomst klopt niet.",
          });
      }
    }
    if (
      event.type === "weekly-review-submitted" &&
      event.payload.week !== isoWeek(event.localDate)
    )
      ctx.addIssue({
        code: "custom",
        message: "De weekreview hoort niet bij deze kalenderweek.",
      });

    if (
      event.type === "scenario-completed" &&
      registry.scenarios.some((s) => s.id === event.entityId) &&
      !validScenarioPath(event.payload.path, event.entityId)
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Het scenariopad is onvolledig of ongeldig.",
      });
    }
  });

const noteSchema = z
  .object({ id, entityId: id, text, updatedAt: timestamp })
  .strict()
  .superRefine((note, ctx) => {
    if (
      note.entityId.startsWith("guidance:") &&
      !validGuidance(note.entityId, note.text)
    )
      ctx.addIssue({
        code: "custom",
        message: "Ongeldige begeleide reflectie of weekbrief.",
      });
    if (
      note.entityId.startsWith("marketing-lab:") &&
      !validateMarketingNote(note.entityId, note.text)
    )
      ctx.addIssue({
        code: "custom",
        message: "Ongeldig gestructureerd marketingwerkblad.",
      });
    if (
      note.entityId.startsWith("product-lab:") &&
      !validProductNote(note.entityId, note.text)
    )
      ctx.addIssue({ code: "custom", message: "Ongeldig productwerkblad." });
    if (
      note.entityId.startsWith("finance-lab:") &&
      !validFinanceNote(note.entityId, note.text)
    )
      ctx.addIssue({
        code: "custom",
        message: "Ongeldig financieel rekenblad.",
      });
    if (
      note.entityId.startsWith("systems-lab:") &&
      !validWorkshop(note.entityId, note.text)
    )
      ctx.addIssue({ code: "custom", message: "Ongeldig systemenwerkblad." });
    if (
      note.entityId.startsWith("leadership-lab:") &&
      !validLeadership(note.entityId, note.text)
    )
      ctx.addIssue({
        code: "custom",
        message: "Ongeldig leiderschapswerkblad.",
      });
    if (
      note.entityId.startsWith("capital-lab:") &&
      !validCapital(note.entityId, note.text)
    )
      ctx.addIssue({ code: "custom", message: "Ongeldig allocatiewerkblad." });
  });
export const ventureSchema = z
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
export const evidenceSchema = z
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
    drafts: z.array(draftSchema).max(512).optional(),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (new Set(data.drafts?.map(d => d.scope)).size !== (data.drafts?.length ?? 0))
      ctx.addIssue({ code: "custom", message: "Dubbele conceptcontexten." });
    for (const key of ["events", "notes", "ventures", "evidence"] as const) {
      if (new Set(data[key].map((item) => item.id)).size !== data[key].length)
        ctx.addIssue({ code: "custom", message: `Dubbele IDs in ${key}.` });
    }
    for (const message of masteryHistoryErrors(data.events)) ctx.addIssue({ code: "custom", message });
    for (const note of data.notes.filter(n => n.entityId.startsWith("mastery:"))) {
      if (!validMastery(note.entityId, note.text)) { ctx.addIssue({ code: "custom", message: "Ongeldige masterynotitie." }); continue; }
      const d = parseMastery(note.text);
      const event = data.events.filter(e => e.entityId === note.entityId).at(-1);
      if ((d.ventureId && !data.ventures.some(v => v.id === d.ventureId)) || event?.type !== "reflection-saved" || event.payload.text !== note.text)
        ctx.addIssue({ code: "custom", message: "Masterynotitie mist venture of bijbehorende vastlegging." });
    }
    for (const event of data.events) {
      if (event.type !== "reflection-saved" || !event.entityId.startsWith("mastery:") || !validMastery(event.entityId, event.payload.text)) continue;
      const d = parseMastery(event.payload.text);
      if (d.ventureId && !data.ventures.some(v => v.id === d.ventureId)) ctx.addIssue({ code: "custom", message: "Onbekende masteryventure." });
      if (!data.notes.some(n => n.entityId === event.entityId && n.text === event.payload.text)) ctx.addIssue({ code: "custom", message: "Masteryvastlegging mist bijbehorende notitie." });
    }
    for (const note of data.notes)
      if (
        note.entityId.startsWith("guidance:") &&
        validGuidance(note.entityId, note.text)
      ) {
        const d = parseGuidance(note.text);
        const latest = data.events
          .filter(
            (e) =>
              e.type === "reflection-saved" && e.entityId === note.entityId,
          )
          .at(-1);
        if (d.ventureId && !data.ventures.some((v) => v.id === d.ventureId))
          ctx.addIssue({
            code: "custom",
            message: "Venture van reflectie ontbreekt.",
          });
        if (
          !latest ||
          latest.type !== "reflection-saved" ||
          latest.payload.text !== note.text
        )
          ctx.addIssue({
            code: "custom",
            message: "Reflectienotitie en laatste vastlegging verschillen.",
          });
        if (
          d.mode === "weekbrief" &&
          latest &&
          d.week !== isoWeek(latest.localDate)
        )
          ctx.addIssue({
            code: "custom",
            message: "Weekbrief hoort niet bij deze kalenderweek.",
          });
      }
    for (const event of data.events) {
      if (
        event.type === "scenario-completed" &&
        event.payload.practice?.ventureId &&
        !data.ventures.some((v) => v.id === event.payload.practice!.ventureId)
      )
        ctx.addIssue({
          code: "custom",
          message: "Venture van scenario-oefening ontbreekt.",
        });
      if (
        event.type === "reflection-saved" &&
        event.entityId.startsWith("guidance:") &&
        validGuidance(event.entityId, event.payload.text)
      ) {
        const d = parseGuidance(event.payload.text);
        if (
          (d.ventureId && !data.ventures.some((v) => v.id === d.ventureId)) ||
          (d.mode === "weekbrief" && d.week !== isoWeek(event.localDate))
        )
          ctx.addIssue({
            code: "custom",
            message:
              "Reflectie verwijst naar onbekende venture of verkeerde week.",
          });
      }
    }
    for (const note of data.notes)
      if (
        note.entityId.startsWith("marketing-lab:") &&
        validateMarketingNote(note.entityId, note.text) &&
        !data.ventures.some(
          (v) => v.id === parseMarketingNote(note.text).ventureId,
        )
      )
        ctx.addIssue({
          code: "custom",
          message: "Venture van het marketingwerkblad ontbreekt.",
        });
    for (const message of productHistoryErrors(data.events))
      ctx.addIssue({ code: "custom", message });
    for (const note of data.notes)
      if (
        note.entityId.startsWith("product-lab:") &&
        validProductNote(note.entityId, note.text)
      ) {
        const draft = parseProductNote(note.text);
        if (!data.ventures.some((v) => v.id === draft.ventureId))
          ctx.addIssue({
            code: "custom",
            message: "Venture van het productwerkblad ontbreekt.",
          });
        const latest = data.events
          .filter(
            (e) =>
              e.type === "reflection-saved" && e.entityId === note.entityId,
          )
          .at(-1);
        if (
          !latest ||
          latest.type !== "reflection-saved" ||
          latest.payload.text !== note.text
        )
          ctx.addIssue({
            code: "custom",
            message: "Productnotitie en versiehistoriek komen niet overeen.",
          });
      }
    for (const note of data.notes)
      if (
        note.entityId.startsWith("finance-lab:") &&
        validFinanceNote(note.entityId, note.text)
      ) {
        const draft = parseFinanceNote(note.text);
        if (!data.ventures.some((v) => v.id === draft.ventureId))
          ctx.addIssue({
            code: "custom",
            message: "Venture van het financiële rekenblad ontbreekt.",
          });
        const latest = data.events
          .filter(
            (e) =>
              e.type === "reflection-saved" && e.entityId === note.entityId,
          )
          .at(-1);
        if (
          !latest ||
          latest.type !== "reflection-saved" ||
          latest.payload.text !== note.text
        )
          ctx.addIssue({
            code: "custom",
            message:
              "Financiële notitie en laatste bewaarde versie komen niet overeen.",
          });
      }
    for (const note of data.notes)
      if (
        note.entityId.startsWith("systems-lab:") &&
        validWorkshop(note.entityId, note.text)
      ) {
        const d = parseWorkshop(note.text);
        if (!data.ventures.some((v) => v.id === d.ventureId))
          ctx.addIssue({
            code: "custom",
            message: "Venture van systemenwerkblad ontbreekt.",
          });
        const latest = data.events
          .filter(
            (e) =>
              e.type === "reflection-saved" && e.entityId === note.entityId,
          )
          .at(-1);
        if (
          !latest ||
          latest.type !== "reflection-saved" ||
          latest.payload.text !== note.text
        )
          ctx.addIssue({
            code: "custom",
            message: "Systemenwerkblad en laatste bewaarde versie verschillen.",
          });
      }
    for (const message of leadershipHistoryErrors(data.events))
      ctx.addIssue({ code: "custom", message });
    for (const note of data.notes)
      if (
        note.entityId.startsWith("leadership-lab:") &&
        validLeadership(note.entityId, note.text)
      ) {
        const d = parseLeadership(note.text);
        if (!data.ventures.some((v) => v.id === d.ventureId))
          ctx.addIssue({
            code: "custom",
            message: "Venture van leiderschapswerkblad ontbreekt.",
          });
        const latest = data.events
          .filter(
            (e) =>
              e.type === "reflection-saved" && e.entityId === note.entityId,
          )
          .at(-1);
        if (
          !latest ||
          latest.type !== "reflection-saved" ||
          latest.payload.text !== note.text
        )
          ctx.addIssue({
            code: "custom",
            message:
              "Leiderschapsnotitie en oorspronkelijke vastlegging verschillen.",
          });
      }
    for (const note of data.notes)
      if (
        note.entityId.startsWith("capital-lab:") &&
        validCapital(note.entityId, note.text)
      ) {
        const d = parseCapital(note.text);
        if (!data.ventures.some((v) => v.id === d.ventureId))
          ctx.addIssue({
            code: "custom",
            message: "Venture van allocatiewerkblad ontbreekt.",
          });
        const latest = data.events
          .filter(
            (e) =>
              e.type === "reflection-saved" && e.entityId === note.entityId,
          )
          .at(-1);
        if (
          !latest ||
          latest.type !== "reflection-saved" ||
          latest.payload.text !== note.text
        )
          ctx.addIssue({
            code: "custom",
            message: "Allocatienotitie en laatste bewaarde versie verschillen.",
          });
      }
    data.events.forEach((event, index) => {
      if (
        event.type !== "reflection-saved" ||
        !event.entityId.startsWith("capital-lab:") ||
        !validCapital(event.entityId, event.payload.text)
      )
        return;
      const d = parseCapital(event.payload.text);
      if (!d.decisionEventId) return;
      const ref = data.events
        .slice(0, index)
        .find((e) => e.id === d.decisionEventId);
      let linked;
      try {
        linked =
          ref?.type === "reflection-saved" &&
          ref.entityId.startsWith("leadership-lab:")
            ? parseLeadership(ref.payload.text)
            : undefined;
      } catch {
        /* Invalid reference is rejected below. */
      }
      if (
        !linked ||
        linked.worksheet !== "decision" ||
        linked.status !== "ready" ||
        linked.ventureId !== d.ventureId ||
        !ref ||
        ref.occurredAt > event.occurredAt
      )
        ctx.addIssue({
          code: "custom",
          message:
            "Kies een eerder volledig Leadership-besluit van dezelfde venture.",
        });
    });
    for (const event of data.events) {
      if (event.type === "evidence-submitted") {
        const record = data.evidence.find(
          (e) => e.id === event.payload.evidenceId,
        );
        if (
          !record ||
          record.missionId !== event.entityId ||
          !data.ventures.some((v) => v.id === record.ventureId) ||
          ![record.observation, record.interpretation, record.nextStep].every(
            (v) => v.trim(),
          )
        )
          ctx.addIssue({
            code: "custom",
            message: "Praktijkbewijs ontbreekt of is onvolledig.",
          });
      }
      if (
        event.type === "weekly-review-submitted" &&
        !data.ventures.some((v) => v.id === event.payload.ventureId)
      )
        ctx.addIssue({
          code: "custom",
          message: "Venture van de weekreview ontbreekt.",
        });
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
  const known = contentEntityIds();
  return [
    ...new Set(
      [
        ...progress.events
          .filter((e) => e.type !== "weekly-review-submitted")
          .map((e) => e.entityId),
        ...progress.evidence.map((e) => e.missionId),
      ].filter(
        (value) =>
          !known.has(value) &&
          !value.startsWith("marketing-lab:") &&
          !value.startsWith("product-lab:") &&
          !value.startsWith("finance-lab:") &&
          !value.startsWith("systems-lab:") &&
          !value.startsWith("leadership-lab:") &&
          !value.startsWith("capital-lab:") &&
          !value.startsWith("guidance:") &&
          !value.startsWith("mastery:"),
      ),
    ),
  ];
}
