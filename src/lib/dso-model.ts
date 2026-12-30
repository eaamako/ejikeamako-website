// Illustrative DSO-to-inverter control loop for the homepage.
// From the dissertation: the nine Volt-VAr curves (Table 18), the 0.44 reactive power limit, the 1-second
// control window, the average solve time, and the latency-versus-utilization points of Chapter 6.
// Made up for this page: feeder voltages, sensitivities, and the rule that picks a curve
// (the study solves a mixed-integer linear program).
export const Q_MAX = 0.44;
export const V1 = 0.92;
export const V4 = 1.08;
export const LIMIT = 1.05;
export const DEFAULT_CURVE = 4;
export const SOLVE_MS = 23;
export const WINDOW_MS = 1000;
export const SATURATED = 99; // % utilization at which updates are lost

/** Rise: voltage rise at full sun with no support. Sensitivity: voltage change per unit of reactive power. */
export const inverters = [
  { name: "Inverter 1", rise: 0.038, sensitivity: 0.05 },
  { name: "Inverter 2", rise: 0.063, sensitivity: 0.08 },
  { name: "Inverter 3", rise: 0.088, sensitivity: 0.12 },
];

/** Deadband edges for curve 1 (narrowest) to 9 (widest). Curve 4 is the IEEE 1547-2018 Category B default. */
export const deadband = (curve: number) => ({ v2: 1 - 0.005 * curve, v3: 1 + 0.005 * curve });

/** Reactive power, per unit of rating. Positive injects, negative absorbs. */
export function voltVar(v: number, curve: number) {
  const { v2, v3 } = deadband(curve);
  if (v < v2) return Math.min(1, (v2 - v) / (v2 - V1)) * Q_MAX;
  if (v > v3) return -Math.min(1, (v - v3) / (V4 - v3)) * Q_MAX;
  return 0;
}

const unsupported = (i: number, sun: number) => 0.992 + inverters[i].rise * sun;

/** Where the inverter and the feeder settle: v = unsupported + sensitivity * q(v). */
export function settle(i: number, sun: number, curve: number) {
  let lo = 0.9;
  let hi = 1.2;
  for (let n = 0; n < 40; n++) {
    const v = (lo + hi) / 2;
    if (v < unsupported(i, sun) + inverters[i].sensitivity * voltVar(v, curve)) lo = v;
    else hi = v;
  }
  return { v: lo, q: voltVar(lo, curve) };
}

/** Large excursions get a narrow deadband (act early); voltages near nominal get a wide one (rest). */
export function pickCurve(i: number, sun: number) {
  const deviation = Math.abs(unsupported(i, sun) - 1);
  return Math.min(9, Math.max(1, Math.round(9 - (8 * (deviation - 0.02)) / 0.045)));
}

/** One-way latency in ms, interpolated between the results reported in Chapter 6. */
const points = [[28, 174.68], [60, 180], [80, 214.78], [98, 248.36], [100, 248.36]];
export function latency(traffic: number) {
  const k = Math.max(1, points.findIndex(([u]) => traffic <= u));
  const [[u0, l0], [u1, l1]] = [points[k - 1], points[k]];
  return l0 + ((l1 - l0) * (traffic - u0)) / (u1 - u0);
}
