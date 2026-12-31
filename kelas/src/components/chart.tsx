import type { LineChart } from "@/lib/test-format";

const colors = ["#0d3a66", "#1f8a5b", "#b97a10", "#a3271f"];
const [width, height, left, right, top, bottom] = [440, 300, 46, 8, 12, 34];

function Marker({ shape, x, y }: { shape: number; x: number; y: number }) {
  const fill = colors[shape];
  if (shape === 0) return <circle cx={x} cy={y} r={5} fill={fill} />;
  if (shape === 1) return <rect x={x - 5} y={y - 5} width={10} height={10} fill={fill} />;
  if (shape === 2) return <path d={`M${x} ${y - 6}l6 11h-12z`} fill={fill} />;
  return <path d={`M${x} ${y - 7}l6 7l-6 7l-6-7z`} fill={fill} />;
}

/** Line chart for Writing Task 1, drawn from the question file. */
export function Chart({ chart }: { chart: LineChart }) {
  const highest = Math.max(1, ...chart.series.flatMap((s) => s.values));
  const magnitude = 10 ** Math.floor(Math.log10(highest));
  const step = [0.1, 0.2, 0.5, 1, 2].map((n) => n * magnitude).find((n) => highest / n <= 10)!;
  const ticks = Array.from({ length: Math.floor(highest / step) + 2 }, (_, i) => +(i * step).toPrecision(6));
  const max = ticks.at(-1)!;
  const x = (i: number) => left + 20 + (i * (width - left - right - 40)) / (chart.categories.length - 1);
  const y = (v: number) => top + (1 - v / max) * (height - top - bottom);
  const description = chart.series.map((s) => `${s.name}: ${s.values.map((v, i) => `${chart.categories[i]} ${v}${chart.unit}`).join(", ")}`).join(". ");

  return (
    <figure className="mt-6">
      <figcaption className="text-center font-bold">{chart.title}</figcaption>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={description} className="mx-auto mt-3 w-full max-w-[36rem]">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={left} x2={width - right} y1={y(t)} y2={y(t)} stroke={t ? "#d5dbe3" : "#43546b"} />
            <text x={left - 8} y={y(t) + 4.5} textAnchor="end" fontSize={14} fill="#43546b">{t}{chart.unit}</text>
          </g>
        ))}
        {chart.categories.map((c, i) => (
          <text key={c} x={x(i)} y={height - 10} textAnchor="middle" fontSize={14} fill="#43546b">{c}</text>
        ))}
        {chart.series.map((s, n) => (
          <g key={s.name}>
            <polyline points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={colors[n]} strokeWidth={2.5} />
            {s.values.map((v, i) => <Marker key={i} shape={n} x={x(i)} y={y(v)} />)}
          </g>
        ))}
      </svg>
      <ul className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm">
        {chart.series.map((s, n) => (
          <li key={s.name} className="flex items-center gap-2">
            <svg aria-hidden="true" viewBox="0 0 28 16" className="h-4 w-7">
              <line x1={0} x2={28} y1={8} y2={8} stroke={colors[n]} strokeWidth={2.5} />
              <Marker shape={n} x={14} y={8} />
            </svg>
            {s.name}
          </li>
        ))}
      </ul>
    </figure>
  );
}
