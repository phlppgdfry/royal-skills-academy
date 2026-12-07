export type Period = "week" | "month" | "year";
export const periodNames: Record<Period, string> = {
  week: "weken",
  month: "maanden",
  year: "jaren",
};
export const MAX_INPUT = 1_000_000_000;
export function parseDecimal(raw: string, signed = false): number | null {
  const s = raw.trim();
  if (!s) return null;
  if (
    !new RegExp(`^${signed ? "-?" : ""}(?:0|[1-9]\\d*)(?:[,.]\\d{1,2})?$`).test(
      s,
    )
  )
    throw new Error(
      "Gebruik 1234,56 of 1234.56, maximaal twee decimalen en geen duizendtallen, spaties of exponenten. 1,000 is niet toegestaan.",
    );
  const value = Number(s.replace(",", "."));
  if (!Number.isFinite(value) || Math.abs(value) > MAX_INPUT)
    throw new Error("Het getal valt buiten het toegestane bereik.");
  return value;
}
export function parseCount(raw: string): number | null {
  const s = raw.trim();
  if (!s) return null;
  if (!/^(?:0|[1-9]\d*)$/.test(s) || Number(s) > 1_000_000)
    throw new Error(
      "Gebruik een geheel aantal tot 1000000, zonder separatoren; leeg is onbekend.",
    );
  return Number(s);
}
export function isMoney(n: unknown, signed = false): n is number {
  return (
    typeof n === "number" &&
    Number.isFinite(n) &&
    Math.abs(n) <= Number.MAX_SAFE_INTEGER / 100 &&
    (signed || n >= 0) &&
    Math.abs(n * 100 - Math.round(n * 100)) < 1e-4
  );
}
const cents = (n: number) => BigInt(Math.round(n * 100));
function euros(n: bigint): number | null {
  return n > BigInt(Number.MAX_SAFE_INTEGER) ||
    n < BigInt(-Number.MAX_SAFE_INTEGER)
    ? null
    : Number(n) / 100;
}
export function moneySum(values: (number | null)[]): number | null {
  if (values.some((n) => n === null || !isMoney(n, true))) return null;
  return euros(values.reduce<bigint>((s, n) => s + cents(n!), 0n));
}
export function contribution(
  price: number | null,
  variableCost: number | null,
) {
  if (!isMoney(price) || !isMoney(variableCost))
    return { amount: null, ratio: null };
  const amount = euros(cents(price) - cents(variableCost));
  return {
    amount,
    ratio:
      price === 0
        ? null
        : Number(cents(price) - cents(variableCost)) / Number(cents(price)),
  };
}
export function margins(
  revenue: number | null,
  cogs: number | null,
  allVariableCosts: number | null,
) {
  const gross = contribution(revenue, cogs),
    variable = contribution(revenue, allVariableCosts);
  return {
    grossProfit: gross.amount,
    grossRatio: gross.ratio,
    contribution: variable.amount,
    contributionRatio: variable.ratio,
  };
}
export function breakEven(
  fixedCosts: number | null,
  price: number | null,
  variableCost: number | null,
): number | null {
  if (!isMoney(fixedCosts) || !isMoney(price) || !isMoney(variableCost))
    return null;
  const c = cents(price) - cents(variableCost);
  if (c <= 0n) return null;
  return Number((cents(fixedCosts) + c - 1n) / c);
}
export function runway(
  cash: number | null,
  netBurn: number | null,
  cashPeriod: Period = "month",
  burnPeriod: Period = "month",
): number | null {
  if (
    !isMoney(cash) ||
    !isMoney(netBurn, true) ||
    cashPeriod !== burnPeriod ||
    netBurn <= 0
  )
    return null;
  return Number(cents(cash)) / Number(cents(netBurn));
}
export function cac(
  spend: number | null,
  customers: number | null,
  spendPeriod: Period = "month",
  customerPeriod: Period = "month",
): number | null {
  if (
    !isMoney(spend) ||
    customers === null ||
    !Number.isSafeInteger(customers) ||
    customers <= 0 ||
    customers > 1_000_000 ||
    spendPeriod !== customerPeriod
  )
    return null;
  return Number(cents(spend)) / 100 / customers;
}
export function payback(
  acquisitionCost: number | null,
  periodContribution: number | null,
): number | null {
  if (
    acquisitionCost === null ||
    !Number.isFinite(acquisitionCost) ||
    acquisitionCost < 0 ||
    acquisitionCost > Number.MAX_SAFE_INTEGER / 100 ||
    !isMoney(periodContribution, true) ||
    periodContribution <= 0
  )
    return null;
  return acquisitionCost / periodContribution;
}
export function ltvScenario(
  periodContribution: number | null,
  periods: number | null,
): number | null {
  if (
    !isMoney(periodContribution, true) ||
    periods === null ||
    !Number.isSafeInteger(periods) ||
    periods < 0 ||
    periods > 120
  )
    return null;
  return euros(cents(periodContribution) * BigInt(periods));
}
export function npv(
  initialInvestment: number | null,
  rate: number | null,
  cashflows: (number | null)[],
): number | null {
  if (
    !isMoney(initialInvestment) ||
    rate === null ||
    !Number.isFinite(rate) ||
    rate <= -1 ||
    rate > 100 ||
    !cashflows.length ||
    cashflows.length > 120 ||
    cashflows.some((n) => !isMoney(n, true))
  )
    return null;
  const result =
    -initialInvestment +
    cashflows.reduce<number>((s, n, i) => s + n! / (1 + rate) ** (i + 1), 0);
  return Number.isFinite(result) &&
    Math.abs(result) <= Number.MAX_SAFE_INTEGER / 100
    ? result
    : null;
}
export function validDate(s: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().slice(0, 10) === s
  );
}
export function addDays(s: string, days: number) {
  if (!validDate(s)) return "";
  const d = new Date(s);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
export function periodValid(period: Period, start: string, end: string) {
  if (!validDate(start) || !validDate(end) || start > end) return false;
  if (period === "week") return addDays(start, 6) === end;
  const d = new Date(start);
  if (period === "month") {
    if (d.getUTCDate() !== 1) return false;
    d.setUTCMonth(d.getUTCMonth() + 1);
    d.setUTCDate(0);
    return d.toISOString().slice(0, 10) === end;
  }
  return start.endsWith("-01-01") && end === start.slice(0, 4) + "-12-31";
}
export function cashPlan(
  opening: number | null,
  rows: { receipts: number | null; payments: number | null }[],
) {
  let balance = isMoney(opening) ? opening : null;
  return rows.map((row, i) => {
    const net =
      isMoney(row.receipts) && isMoney(row.payments)
        ? moneySum([row.receipts, -row.payments])
        : null;
    const start = balance;
    balance = start === null || net === null ? null : moneySum([start, net]);
    return { week: i + 1, opening: start, net, closing: balance };
  });
}
export type Scenario = {
  price: number | null;
  cogsPerUnit: number | null;
  otherVariablePerUnit: number | null;
  fixedCosts: number | null;
  units: number | null;
  cash: number | null;
  receipts: number | null;
  payments: number | null;
  acquisitionSpend: number | null;
  newCustomers: number | null;
  contributionPerCustomer: number | null;
  ltvPeriods: number | null;
};
export function scenarioResult(
  s: Scenario,
  period: Period,
  start: string,
  end: string,
) {
  const issues: string[] = [];
  if (!periodValid(period, start, end))
    issues.push(
      "Kies één volledige kalendermaand, één kalenderjaar of zeven opeenvolgende dagen met bijpassende periode-eenheid.",
    );
  const variable = moneySum([s.cogsPerUnit, s.otherVariablePerUnit]);
  const unit = contribution(s.price, variable);
  const multiply = (n: number | null) =>
    isMoney(n) &&
    s.units !== null &&
    Number.isSafeInteger(s.units) &&
    s.units >= 0 &&
    s.units <= 1_000_000
      ? euros(cents(n) * BigInt(s.units))
      : null;
  const revenue = multiply(s.price),
    cogs = multiply(s.cogsPerUnit),
    variableTotal = multiply(variable);
  const m = margins(revenue, cogs, variableTotal);
  const profit =
    m.contribution === null || s.fixedCosts === null
      ? null
      : moneySum([m.contribution, -s.fixedCosts]);
  const burn =
    isMoney(s.receipts) && isMoney(s.payments)
      ? moneySum([s.payments, -s.receipts])
      : null;
  const acquisition = cac(s.acquisitionSpend, s.newCustomers);
  if (revenue === null && s.price !== null && s.units !== null)
    issues.push(
      "Omzet is onbekend, ongeldig of buiten het veilige centenbereik.",
    );
  if (issues.length)
    return {
      issues,
      unit: { amount: null, ratio: null },
      revenue: null,
      ...margins(null, null, null),
      profit: null,
      breakEven: null,
      burn: null,
      runway: null,
      cac: null,
      payback: null,
      ltv: null,
    };
  return {
    issues,
    unit,
    revenue,
    ...m,
    profit,
    breakEven: breakEven(s.fixedCosts, s.price, variable),
    burn,
    runway: runway(s.cash, burn),
    cac: acquisition,
    payback: payback(acquisition, s.contributionPerCustomer),
    ltv: ltvScenario(s.contributionPerCustomer, s.ltvPeriods),
  };
}
export const eur = (n: number | null) =>
  n === null
    ? "Onbekend / niet berekenbaar"
    : new Intl.NumberFormat("nl-BE", {
        style: "currency",
        currency: "EUR",
      }).format(n);
