"use client";

import { useMemo, useState } from "react";
import { demand, hours, simulate } from "@/lib/battery-model";

const W = 780;
const H = 400;
const PAD = { l: 44, r: 8, t: 34, b: 44 };
const MIN = -1.5;
const MAX = 5.5;
const x = (h: number) => PAD.l + (h / 24) * (W - PAD.l - PAD.r);
const y = (v: number) => PAD.t + ((MAX - v) / (MAX - MIN)) * (H - PAD.t - PAD.b);
const pts = (v: number[]) => v.map((n, i) => `${x(hours[i]).toFixed(1)},${y(n).toFixed(1)}`);
const line = (v: number[]) => `M${pts(v).join("L")}`;
const between = (a: number[], b: number[]) => `M${pts(a).join("L")}L${pts(b).reverse().join("L")}Z`;

export function BatteryModel() {
  const [solar, setSolar] = useState(3);
  const [battery, setBattery] = useState(4);
  const m = useMemo(() => simulate(solar, battery), [solar, battery]);
  const cut = Math.round(m.reduction);
  const result =
    battery === 0
      ? `Without a battery, the grid must supply ${m.before.toFixed(1)} MW at the evening peak.`
      : `This battery cuts the evening peak by ${cut}%, from ${m.before.toFixed(1)} to ${m.after.toFixed(1)} MW.`;

  return (
    <section className="model section" aria-labelledby="model-title">
      <div className="wrap model-grid">
        <div>
          <h2 id="model-title" className="section-title">
            Try the problem I work on
          </h2>
          <p className="mt-4">
            Solar floods the grid at noon, then fades just as everyone gets home. A well-scheduled battery stores the
            surplus and gives it back at the peak.
          </p>
          <Slider label="Battery size" unit="MWh" max={8} value={battery} onChange={setBattery} />
          <Slider label="Solar capacity" unit="MW" max={4} value={solar} onChange={setSolar} />
          <p className="model-result mt-5">{result}</p>
        </div>
        <div>
          <div className="model-legend mb-3">
            <span>
              <i className="swatch" style={{ borderColor: "var(--line-strong)" }} /> Community demand
            </span>
            <span>
              <i className="swatch" style={{ borderColor: "var(--solar)", borderTopStyle: "dashed" }} /> Grid supply, no battery
            </span>
            <span>
              <i className="swatch" style={{ borderColor: "var(--accent)" }} /> Grid supply, with battery
            </span>
            <span>
              <i className="swatch swatch-area" style={{ background: "var(--storage-fill)", opacity: 0.45 }} /> Battery charging or
              discharging
            </span>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Power over one day. ${result}`}>
            {[0, 2, 4].map((v) => (
              <g key={v}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="var(--line-strong)" strokeWidth={v === 0 ? 1.5 : 0.75} />
                <text x={PAD.l - 10} y={y(v) + 5} textAnchor="end">
                  {v}
                </text>
              </g>
            ))}
            <text x={0} y={16}>
              MW
            </text>
            {["Midnight", "6 am", "Noon", "6 pm", "Midnight"].map((t, i) => (
              <text key={i} x={x(i * 6)} y={H - 8} textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"}>
                {t}
              </text>
            ))}
            <path d={between(demand, m.net)} fill="var(--solar-fill)" opacity={0.16} />
            <path d={between(m.net, m.out)} fill="var(--storage-fill)" opacity={0.45} />
            <path d={line(demand)} fill="none" stroke="var(--line-strong)" strokeWidth={2.5} />
            <path d={line(m.net)} fill="none" stroke="var(--solar)" strokeWidth={2} strokeDasharray="6 5" />
            <path d={line(m.out)} fill="none" stroke="var(--accent)" strokeWidth={3.5} strokeLinejoin="round" />
          </svg>
          <p className="muted mt-3 text-base">A simplified model made for this page, not data from my published studies.</p>
        </div>
      </div>
    </section>
  );
}

function Slider({ label, unit, max, value, onChange }: { label: string; unit: string; max: number; value: number; onChange: (v: number) => void }) {
  return (
    <label className="slider">
      <span className="slider-row">
        {label}
        <output>
          {value.toFixed(1)} {unit}
        </output>
      </span>
      <input
        type="range"
        min={0}
        max={max}
        step={0.5}
        value={value}
        aria-valuetext={`${value} ${unit}`}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}
