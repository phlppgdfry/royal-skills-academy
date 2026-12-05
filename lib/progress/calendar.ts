/** Calendar arithmetic uses UTC as a neutral representation of a local date, never 24-hour increments of a Brussels instant. */
export function localDate(instant: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Brussels",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(instant);
}

function parseDate(date: string) {
  const value = new Date(`${date}T12:00:00.000Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number.isNaN(value.getTime()) ||
    value.toISOString().slice(0, 10) !== date
  )
    throw new Error("Ongeldige kalenderdatum.");
  return value;
}

export function addDays(date: string, count: number) {
  const value = parseDate(date);
  value.setUTCDate(value.getUTCDate() + count);
  return value.toISOString().slice(0, 10);
}

export function isoWeek(date: string) {
  const value = parseDate(date);
  value.setUTCDate(value.getUTCDate() + 4 - (value.getUTCDay() || 7));
  const year = value.getUTCFullYear();
  const start = new Date(Date.UTC(year, 0, 1, 12));
  const week = Math.ceil(
    ((value.getTime() - start.getTime()) / 86400000 + 1) / 7,
  );
  return `${year}-W${String(week).padStart(2, "0")}`;
}
