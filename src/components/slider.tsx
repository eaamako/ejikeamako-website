export function Slider({
  label,
  unit,
  min = 0,
  max,
  step = 0.5,
  digits = 1,
  value,
  onChange,
}: {
  label: string;
  unit: string;
  min?: number;
  max: number;
  step?: number;
  digits?: number;
  value: number;
  onChange: (v: number) => void;
}) {
  const text = `${value.toFixed(digits)}${unit === "%" ? "" : " "}${unit}`;
  return (
    <label className="slider">
      <span className="slider-row">
        {label}
        <output>{text}</output>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={text} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}
