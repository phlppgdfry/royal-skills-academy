import { registry } from "../content/registry";
const routes: Record<
  string,
  { lesson: string; exercise: string; worksheet: string; question: string }
> = {
  queen: {
    lesson: "queen-q01",
    exercise: "skeptical-buyer",
    worksheet: "/worksheets/",
    question:
      "Welke recente situatie wil je eerst begrijpen, en welke vraag laat ruimte voor een afwijzing?",
  },
  king: {
    lesson: "king-k06",
    exercise: "case-marketing-claim",
    worksheet: "/labs/marketing/",
    question:
      "Welke begrensde belofte en doelgroep wil je toetsen; welke claim mist nog bewijs?",
  },
  emperor: {
    lesson: "emperor-e09",
    exercise: "case-product-criteria",
    worksheet: "/labs/product/",
    question:
      "Welke aanname kan falen en welk criterium leg je vóór de proef vast?",
  },
  financial: {
    lesson: "financial-f07",
    exercise: "case-finance-profit-cash",
    worksheet: "/labs/finance/",
    question:
      "Welke kaspost, periode en verplichting zijn bekend; wat blijft onbekend?",
  },
  leverage: {
    lesson: "leverage-l01",
    exercise: "",
    worksheet: "/labs/systems/",
    question:
      "Welke taakgrens, eigenaar en handmatige observatie zijn nodig vóór een systeemkeuze?",
  },
  leadership: {
    lesson: "leadership-s12",
    exercise: "case-leadership-capacity",
    worksheet: "/labs/leadership/",
    question:
      "Welk doel, mandaat, belang en capaciteitsalternatief verdienen een expliciete afweging?",
  },
  capital: {
    lesson: "capital-c18",
    exercise: "case-capital-positive-npv",
    worksheet: "/labs/capital/",
    question:
      "Hoe verhouden extra kas, eigen grens, tijd, reserve en uitstel zich tot elkaar?",
  },
};
export function recommend(domain: string, need: string, content = registry) {
  const r = routes[domain];
  if (!r)
    return {
      available: false,
      href: "/academies/",
      label: "Kies een beschikbaar domein",
      question: "Welke onzekerheid wil je onderzoeken?",
    };
  const lesson = content.lessons.find(
    (l) => l.id === r.lesson && l.status === "published",
  );
  const exercise = content.scenarios.find(
    (s) => s.id === r.exercise && s.status === "published",
  );
  if (!lesson)
    return {
      available: false,
      href: "/academies/",
      label: "Bronles ontbreekt; bekijk beschikbare academies",
      question: r.question,
    };
  return {
    available: true,
    href:
      need === "understand"
        ? `/learn/${lesson.id}/`
        : need === "practice" && exercise
          ? `/practice/${exercise.id}/`
          : r.worksheet,
    label:
      need === "understand"
        ? lesson.title
        : need === "practice" && exercise
          ? exercise.title
          : "Werk een begrensde bewijsactie uit",
    question: r.question,
  };
}
