"use client";

import { useEffect, useRef, useState } from "react";
import { Slider } from "@/components/slider";
import {
  DEFAULT_CURVE, deadband, inverters, latency, LIMIT, pickCurve, Q_MAX, SATURATED, settle, SOLVE_MS, V1, V4, voltVar, WINDOW_MS,
} from "@/lib/dso-model";

const SLOWDOWN = 6; // one second of control plays in six
const DEFAULTS = inverters.map(() => DEFAULT_CURVE);
const pu = (v: number) => v.toFixed(3);

/* Network drawing */
const DSO = [70, 165];
const FAN = [250, 165];
const GATEWAY = [470, 165];
const ENDS = [[590, 55], [590, 165], [590, 275]];

/** Point at fraction f of the way from inverter i to the DSO. Most of the delay is on the radio link. */
function along(i: number, f: number) {
  const legs: [number[], number[], number, number][] = [
    [ENDS[i], GATEWAY, 0, 0.15],
    [GATEWAY, FAN, 0.15, 0.85],
    [FAN, DSO, 0.85, 1],
  ];
  const [a, b, from, to] = legs.find((l) => f <= l[3]) ?? legs[2];
  const t = (f - from) / (to - from);
  return { cx: a[0] + (b[0] - a[0]) * t, cy: a[1] + (b[1] - a[1]) * t };
}

export function DsoModel() {
  const [coordinated, setCoordinated] = useState(true);
  const [sun, setSun] = useState(100);
  const [traffic, setTraffic] = useState(30);
  const [curves, setCurves] = useState(DEFAULTS);
  const [chosen, setChosen] = useState(2);
  const [ms, setMs] = useState(0);
  const [run, setRun] = useState(0); // 0 until the section is first seen
  const section = useRef<HTMLElement>(null);

  const oneWay = latency(traffic);
  const lost = traffic >= SATURATED;
  const total = oneWay * 2 + SOLVE_MS;
  const end = lost ? WINDOW_MS : total;
  const done = ms >= end;

  useEffect(() => {
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setRun(1);
        seen.disconnect();
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    if (section.current) seen.observe(section.current);
    return () => seen.disconnect();
  }, []);

  // Play one control cycle whenever an input changes. New settings apply only if the command arrives.
  useEffect(() => {
    if (!run || !coordinated) return;
    const finish = () => {
      setMs(end);
      if (!lost) setCurves(inverters.map((_, i) => pickCurve(i, sun / 100)));
    };
    setMs(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const t = (now - start) / SLOWDOWN;
      if (t >= end) return finish();
      setMs(t);
      frame = requestAnimationFrame(tick);
    };
    const wait = setTimeout(() => (frame = requestAnimationFrame(tick)), 250);
    return () => {
      clearTimeout(wait);
      cancelAnimationFrame(frame);
    };
  }, [run, coordinated, sun, end, lost]);

  const setMode = (on: boolean) => {
    setCoordinated(on);
    setMs(0);
    if (!on) setCurves(DEFAULTS);
  };

  const now = inverters.map((_, i) => settle(i, sun / 100, curves[i]));
  const before = inverters.map((_, i) => settle(i, sun / 100, DEFAULT_CURVE));
  const worst = now.reduce((w, s, i) => (s.v > now[w].v ? i : w), 0);
  const over = now[worst].v > LIMIT;
  const standing = over
    ? `${inverters[worst].name} is at ${pu(now[worst].v)} pu, above the ${LIMIT} limit.`
    : `All three inverters are within the ${LIMIT} pu limit.`;

  let result: string;
  if (!coordinated) result = `Working alone on default settings: ${standing}`;
  else if (!done) result = "The control center is reading voltages and working out new settings…";
  else if (lost) result = `The network is saturated and the update was lost. The inverters carry on with their last settings. ${standing}`;
  else if (before[worst].v > LIMIT && !over)
    result = `New settings landed in ${Math.round(total)} ms. ${inverters[worst].name} is at ${pu(now[worst].v)} pu, inside the limit. On default settings it would be at ${pu(before[worst].v)}.`;
  else result = `New settings landed in ${Math.round(total)} ms. ${standing}`;

  // Packet positions: telemetry travels up, commands travel down.
  const up = ms / oneWay;
  const down = (ms - oneWay - SOLVE_MS) / oneWay;
  const packets = coordinated && !done && ms > 0;
  const downAt = lost ? Math.min(down, 0.5) : down;
  const dropped = coordinated && lost && down >= 0.5;

  return (
    <section ref={section} className="loop section" aria-labelledby="loop-title">
      <div className="wrap">
        <h2 id="loop-title" className="section-title">
          Now let the control center talk to the inverters
        </h2>
        <p className="mt-4 max-w-[62ch]">
          Strong sun pushes voltage up at the far end of a feeder. Smart inverters pull it back down by absorbing reactive power. The
          distribution system operator (DSO) can retune them from a distance, if its messages get through in time.
        </p>

        <div className="loop-grid">
          <div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Who sets the inverters">
              <button type="button" className="chip" aria-pressed={!coordinated} onClick={() => setMode(false)}>
                Inverters alone
              </button>
              <button type="button" className="chip" aria-pressed={coordinated} onClick={() => setMode(true)}>
                DSO coordinated
              </button>
            </div>
            <Slider label="Sunlight" unit="%" max={100} step={5} digits={0} value={sun} onChange={setSun} />
            <Slider label="Radio network load" unit="%" min={28} max={100} step={1} digits={0} value={traffic} onChange={setTraffic} />
            <p className="loop-result mt-5" role="status">
              {result}
            </p>
            <button type="button" className="btn mt-4" disabled={!coordinated} onClick={() => setRun((n) => n + 1)}>
              Send another update
            </button>
          </div>

          <div>
            <svg viewBox="0 0 780 330" role="img" aria-label={`Control center linked to three solar inverters by fiber, a shared radio network and Ethernet. ${now.map((s, i) => `${inverters[i].name}: ${pu(s.v)} per unit`).join(". ")}.`}>
              <g stroke="var(--line-strong)" strokeWidth={2} opacity={coordinated ? 1 : 0.35}>
                <line x1={DSO[0]} y1={DSO[1]} x2={FAN[0]} y2={FAN[1]} />
                <line x1={FAN[0]} y1={FAN[1]} x2={GATEWAY[0]} y2={GATEWAY[1]} strokeWidth={14} stroke="var(--line)" />
                {ENDS.map(([x, y], i) => (
                  <line key={i} x1={GATEWAY[0]} y1={GATEWAY[1]} x2={x} y2={y} />
                ))}
              </g>
              {/* Other traffic sharing the radio link */}
              {Array.from({ length: Math.round((traffic - 28) / 4) + 2 }, (_, k) => (
                <circle key={k} cx={270 + ((k * 0.618) % 1) * 180} cy={165 + ((k % 3) - 1) * 4} r={2.5} fill="var(--muted)" opacity={coordinated ? 1 : 0.35} />
              ))}
              <text x={160} y={148} textAnchor="middle">Fiber</text>
              <text x={360} y={140} textAnchor="middle">Radio mesh</text>
              <text x={478} y={275} textAnchor="middle">Ethernet</text>
              {[FAN, GATEWAY].map(([x, y]) => (
                <rect key={x} x={x - 13} y={y - 13} width={26} height={26} rx={5} fill="var(--bg)" stroke="var(--line-strong)" strokeWidth={2} />
              ))}
              <rect x={DSO[0] - 42} y={DSO[1] - 30} width={84} height={60} rx={7} fill="var(--accent)" opacity={coordinated ? 1 : 0.35} />
              <text x={DSO[0]} y={DSO[1] + 9} textAnchor="middle" className="on-accent">DSO</text>

              {ENDS.map(([x, y], i) => (
                <g key={i}>
                  <rect x={x - 19} y={y - 19} width={38} height={38} rx={6} fill="var(--solar-fill)" stroke={i === chosen ? "var(--heading)" : "none"} strokeWidth={3} />
                  <path d={`M${x - 10},${y}q5,-13 10,0t10,0`} fill="none" stroke="#3a2200" strokeWidth={2.5} />
                  <text x={x + 32} y={y - 5} className="strong">{inverters[i].name}</text>
                  <text x={x + 32} y={y + 22}>
                    {pu(now[i].v)}
                    {now[i].v > LIMIT ? " ▲ high" : " pu"}
                  </text>
                </g>
              ))}

              {packets &&
                inverters.map((_, i) => {
                  const lag = i * 0.04;
                  const f = up <= 1 ? (up * 1.08) - lag : 1 - (downAt * 1.08 - lag);
                  if (f <= 0 || f >= 1 || (up > 1 && down < 0) || dropped) return null;
                  return <circle key={i} {...along(i, f)} r={9} fill={up <= 1 ? "var(--solar)" : "var(--accent)"} stroke="var(--bg)" strokeWidth={2} />;
                })}
              {dropped && <path d="M348,153l24,24m0,-24l-24,24" stroke="var(--strong)" strokeWidth={5} strokeLinecap="round" />}
            </svg>

            <div className="budget" aria-hidden="true">
              <div className="budget-bar" style={{ opacity: coordinated ? 1 : 0.35 }}>
                <i style={{ width: `${(Math.min(ms, oneWay) / WINDOW_MS) * 100}%`, background: "var(--solar)" }} />
                <i style={{ width: `${(Math.min(Math.max(ms - oneWay, 0), SOLVE_MS) / WINDOW_MS) * 100}%`, background: "var(--heading)" }} />
                {!lost && <i style={{ width: `${(Math.min(Math.max(ms - oneWay - SOLVE_MS, 0), oneWay) / WINDOW_MS) * 100}%`, background: "var(--accent)" }} />}
              </div>
              <div className="budget-scale">
                <span>0 ms</span>
                <span>1-second control window</span>
              </div>
            </div>
            <div className="model-legend mt-2">
              <span><i className="swatch" style={{ borderColor: "var(--solar)" }} /> Voltage readings going up</span>
              <span><i className="swatch" style={{ borderColor: "var(--heading)" }} /> DSO deciding</span>
              <span><i className="swatch" style={{ borderColor: "var(--accent)" }} /> New settings coming down</span>
            </div>
          </div>
        </div>

        <div className="loop-detail">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Inverter to inspect">
            <span className="mr-2 basis-full font-semibold sm:basis-auto">Look inside</span>
            {inverters.map((inv, i) => (
              <button key={inv.name} type="button" className="chip" aria-pressed={i === chosen} onClick={() => setChosen(i)}>
                {inv.name}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-10 md:grid-cols-2">
            <DroopChart curve={curves[chosen]} state={now[chosen]} />
            <Waveform power={0.9 * (sun / 100)} q={now[chosen].q} />
          </div>
        </div>

        <p className="mt-8 max-w-[75ch]">
          In my full study, the inverters ran on a Typhoon HIL real-time simulator, linked to OpenDSS for the feeder and OMNeT++ for the
          network. On the IEEE 8500-node feeder, DSO-coordinated Volt-VAr with Volt-Watt cut peak voltage violations by 22.6%,
          against 4.8% for inverters acting alone, and curtailed 0.51% of the solar energy instead of 1.65%.
        </p>
        <p className="muted mt-3 max-w-[85ch] text-base">
          A simplified simulation based on Chapters 6 and 7 of my dissertation, slowed down {SLOWDOWN} times. The message delays and
          Volt-VAr curves follow the study. The feeder voltages are made up for this page. Voltages are per unit (pu), where 1.00 is
          nominal.
        </p>
      </div>
    </section>
  );
}

const W = 520;
const H = 300;
const vx = (v: number) => 20 + ((v - 0.91) / 0.18) * (W - 40);
const qy = (q: number) => 140 - (q / Q_MAX) * 90;
const droop = (c: number) => {
  const { v2, v3 } = deadband(c);
  return `M${[0.91, V1, v2, v3, V4, 1.09].map((v) => `${vx(v).toFixed(1)},${qy(voltVar(v, c)).toFixed(1)}`).join("L")}`;
};

function DroopChart({ curve, state }: { curve: number; state: { v: number; q: number } }) {
  const share = Math.round(Math.abs(state.q) * 100);
  const doing = share === 0 ? "resting, with no reactive power needed" : `${state.q < 0 ? "absorbing" : "injecting"} reactive power at ${share}% of its rating`;
  const { v2, v3 } = deadband(curve);
  return (
    <figure>
      <figcaption>
        <h3 className="text-xl">Its Volt-VAr curve</h3>
        <p className="loop-caption">
          At {pu(state.v)} pu it is {doing}. It stays idle between {pu(v2)} and {pu(v3)} pu.
        </p>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Volt-VAr curve ${curve} of 9. The inverter is ${doing}.`}>
        <rect x={vx(LIMIT)} y={30} width={vx(1.09) - vx(LIMIT)} height={220} fill="var(--sunk)" />
        <text x={vx(1.09) - 6} y={50} textAnchor="end">Too high</text>
        <line x1={vx(0.91)} x2={vx(1.09)} y1={qy(0)} y2={qy(0)} stroke="var(--line-strong)" />
        <text x={vx(0.91)} y={36}>Inject</text>
        <text x={vx(0.91)} y={246}>Absorb</text>
        {[0.95, 1, 1.05].map((v) => (
          <g key={v}>
            <line x1={vx(v)} x2={vx(v)} y1={30} y2={250} stroke="var(--line)" />
            <text x={vx(v)} y={280} textAnchor="middle">{v.toFixed(2)}</text>
          </g>
        ))}
        <path d={droop(DEFAULT_CURVE)} fill="none" stroke="var(--muted)" strokeWidth={2} strokeDasharray="6 5" />
        <path d={droop(curve)} fill="none" stroke="var(--accent)" strokeWidth={3.5} strokeLinejoin="round" />
        <circle cx={vx(state.v)} cy={qy(state.q)} r={9} fill="var(--solar)" stroke="var(--bg)" strokeWidth={3} />
      </svg>
      <div className="model-legend mt-2">
        <span><i className="swatch" style={{ borderColor: "var(--accent)" }} /> In use (curve {curve} of 9)</span>
        <span><i className="swatch" style={{ borderColor: "var(--muted)", borderTopStyle: "dashed" }} /> IEEE 1547 default</span>
        <span><i className="swatch swatch-dot" style={{ background: "var(--solar)" }} /> Operating now</span>
      </div>
    </figure>
  );
}

/** Two 60 Hz cycles at the inverter terminals. Absorbing reactive power makes the exported current lead. */
function Waveform({ power, q }: { power: number; q: number }) {
  const size = Math.hypot(power, q);
  const shift = size ? Math.atan2(-q, power) : 0;
  const degrees = Math.round((Math.abs(shift) * 180) / Math.PI);
  const wave = (amp: number, phase: number) =>
    `M${Array.from({ length: 101 }, (_, k) => `${(20 + (k / 100) * (W - 40)).toFixed(1)},${(140 - amp * 100 * Math.sin((k / 100) * 4 * Math.PI + phase)).toFixed(1)}`).join("L")}`;
  const text =
    size < 0.005
      ? "No sun, so no current is flowing."
      : degrees === 0
        ? "Current is in step with voltage, so all of the output is real power."
        : `Current runs ${degrees}° ${shift > 0 ? "ahead of" : "behind"} voltage. That shift is the reactive power.`;
  return (
    <figure>
      <figcaption>
        <h3 className="text-xl">Its output, within 33 milliseconds</h3>
        <p className="loop-caption">{text}</p>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Voltage and current waveforms. ${text}`}>
        <line x1={20} x2={W - 20} y1={140} y2={140} stroke="var(--line-strong)" />
        <path d={wave(1, 0)} fill="none" stroke="var(--muted)" strokeWidth={2} strokeDasharray="6 5" />
        <path d={wave(size, shift)} fill="none" stroke="var(--solar)" strokeWidth={3.5} />
        <text x={20} y={280}>0 ms</text>
        <text x={W - 20} y={280} textAnchor="end">33 ms</text>
      </svg>
      <div className="model-legend mt-2">
        <span><i className="swatch" style={{ borderColor: "var(--muted)", borderTopStyle: "dashed" }} /> Voltage</span>
        <span><i className="swatch" style={{ borderColor: "var(--solar)" }} /> Current</span>
      </div>
    </figure>
  );
}
