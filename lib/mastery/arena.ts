export const arenaRounds = [
  { title: "1 · Eerst bewijs of direct bouwen?", information: "Fictief Haven heeft 1500 EUR, 24 projecturen en een eigen kasgrens van 500 EUR. Drie contacten tonen interesse; koopbewijs ontbreekt.", choices: [
    { id: "observe", title: "Twee overdrachten observeren", cash: -200, hours: 4, consequence: "In dit fictieve pad blijkt één probleem urgent en één incidenteel. Dit is geschreven case-informatie, geen gemeten klantonderzoek." },
    { id: "build", title: "Een uitgebreide demo bouwen", cash: -900, hours: 12, consequence: "De geschreven case geeft een werkende demo, maar nog geen bewijs van betaling. Technische voortgang beantwoordt de vraag naar urgentie niet." },
  ] },
  { title: "2 · De eerste levering begrenzen", information: "Nieuwe case-informatie: een prospect vraagt een proef. Herstel bij onduidelijke invoer blijft mogelijk. De regelbedragen hieronder zijn vaste fictieve gevolgen, geen voorspelling.", choices: [
    { id: "limited", title: "Eén afgebakende proef met controle", cash: -100, hours: 4, consequence: "De case levert één gecontroleerd werkstuk, nog geen herhaalbare verkoop. De proef kost netto 100 EUR; er wordt geen omzet verondersteld." },
    { id: "wide", title: "Breed pakket met voorschot toezeggen", cash: 200, hours: 10, consequence: "De case schrijft een netto kasontvangst van 200 EUR en tien uur inzet voor. Er blijft onzekere nazorg buiten de horizon; een voorschot is geen volledige winst." },
  ] },
  { title: "3 · Middelen behouden of uitbreiding?", information: "Nieuwe case-informatie: dezelfde leverancier biedt een uitbreiding. Herhaalde vraag en nazorg zijn nog onbekend. Vergelijk je resterende middelen met de eigen grens.", choices: [
    { id: "reserve", title: "Reserveren en een review plannen", cash: 0, hours: 0, consequence: "Je behoudt middelen; mogelijk stel je nuttig leren uit. Noteer welk bewijs de volgende inzet rechtvaardigt." },
    { id: "expand", title: "De uitbreiding nu kopen", cash: -900, hours: 8, consequence: "De case trekt 900 EUR en acht uur af zonder extra opbrengst aan te nemen. Een overschreden grens vraagt heroverweging, geen verborgen financiering." },
  ] },
] as const;
export function arenaResult(path: readonly string[]) {
  if (path.length > arenaRounds.length) throw Error("Te veel ronden.");
  let cash = 1500, hours = 24;
  const history = path.map((id, i) => {
    const choice = arenaRounds[i].choices.find(c => c.id === id);
    if (!choice) throw Error("Keuze hoort niet bij deze ronde.");
    cash += choice.cash; hours -= choice.hours;
    return { round: i + 1, title: choice.title, consequence: choice.consequence, cash, hours, boundary: cash < 500 || hours < 0 };
  });
  return { cash, hours, complete: path.length === 3, boundary: history.some(h => h.boundary), history };
}
