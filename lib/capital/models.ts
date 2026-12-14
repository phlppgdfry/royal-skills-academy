import { npv, moneySum, isMoney, type Period } from "../finance/math";
export function periodicNPV(
  initial: number | null,
  flows: (number | null)[],
  ratePercent: number | null,
  flowPeriod: Period,
  ratePeriod: Period,
) {
  if (
    flowPeriod !== ratePeriod ||
    ratePercent === null ||
    !Number.isFinite(ratePercent)
  )
    return null;
  return npv(initial, ratePercent / 100, flows);
}
export function scenarioRange(values: (number | null)[]) {
  return values.length === 0 ||
    values.some((v) => v === null || !Number.isFinite(v))
    ? null
    : {
        low: Math.min(...(values as number[])),
        high: Math.max(...(values as number[])),
      };
}
export function liquidity(
  cash: number | null,
  initial: number | null,
  flows: (number | null)[],
  buffer: number | null,
) {
  let balance =
    isMoney(cash) && isMoney(initial) ? moneySum([cash, -initial]) : null;
  const balances = [balance];
  for (const flow of flows) {
    balance =
      balance === null || !isMoney(flow, true)
        ? null
        : moneySum([balance, flow]);
    balances.push(balance);
  }
  const minimum = balances.some((v) => v === null)
    ? null
    : Math.min(...(balances as number[]));
  return {
    balances,
    minimum,
    bufferGap:
      minimum === null || !isMoney(buffer)
        ? null
        : moneySum([minimum, -buffer]),
  };
}
