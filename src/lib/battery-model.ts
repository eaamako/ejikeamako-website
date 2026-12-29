// Illustrative one-day feeder model for the homepage chart.
// Not taken from, or calibrated to, any published study.
export const STEPS = 97; // 15-minute points, 00:00 to 24:00
const DT = 0.25;
const EFFICIENCY = 0.9; // round trip
const SPLIT = 16; // charge before 16:00, discharge after

const bump = (h: number, centre: number, width: number) => Math.exp(-(((h - centre) / width) ** 2) / 2);

export const hours = Array.from({ length: STEPS }, (_, i) => i * DT);
export const demand = hours.map((h) => 2.3 + 0.9 * bump(h, 8, 1.8) + 0.5 * bump(h, 14, 3.5) + 2.5 * bump(h, 19.3, 2.1));
const sun = hours.map((h) => (h > 6 && h < 18.5 ? Math.sin((Math.PI * (h - 6)) / 12.5) ** 1.6 : 0));

/** Find the level where the energy on one side of it matches a target. */
function solve(energyAt: (level: number) => number, target: number, rising: boolean) {
  let lo = -8;
  let hi = 8;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (energyAt(mid) > target === rising) hi = mid;
    else lo = mid;
  }
  return (lo + hi) / 2;
}

export function simulate(solarMW: number, batteryMWh: number) {
  const power = batteryMWh / 2.5; // 2.5-hour battery
  const net = demand.map((d, i) => d - solarMW * sun[i]);
  const day = (i: number) => hours[i] >= 8 && hours[i] < SPLIT;
  const evening = (i: number) => hours[i] >= SPLIT;
  const total = (f: (n: number, i: number) => number) => net.reduce((s, n, i) => s + f(n, i) * DT, 0);

  const discharge = (level: number) => (n: number, i: number) => (evening(i) ? Math.min(Math.max(n - level, 0), power) : 0);
  const charge = (level: number) => (n: number, i: number) => (day(i) ? Math.min(Math.max(level - n, 0), power) : 0);

  // Shave the evening down to a flat level, then refill from the midday valley.
  const levels = (energy: number) => ({
    top: solve((l) => total(discharge(l)), energy, false),
    floor: solve((l) => total(charge(l)), energy / EFFICIENCY, true),
  });

  // Cycle only as much energy as fits without recharging creating a new peak.
  let used = batteryMWh;
  if (levels(used).floor > levels(used).top) {
    let lo = 0;
    for (let i = 0; i < 16; i++) {
      const mid = (lo + used) / 2;
      const l = levels(mid);
      if (l.floor > l.top) used = mid;
      else lo = mid;
    }
    used = lo;
  }
  const { top, floor } = levels(used);
  const out = net.map((n, i) => n + (used ? charge(floor)(n, i) - discharge(top)(n, i) : 0));

  const before = Math.max(...net);
  const after = Math.max(...out);
  return { net, out, before, after, reduction: (1 - after / before) * 100 };
}
