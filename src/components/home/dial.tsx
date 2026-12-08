import { cn } from "@/lib/utils";

/**
 * A big measuring dial drawn in SVG: fine ticks, longer ticks at each label, and labels along the rim.
 * Pure markup; callers rotate the [data-dial-rotor] group (GSAP) to move labels past a fixed needle.
 */
export function DialFace({
  labels,
  cx,
  cy,
  r,
  startAngle,
  step,
  span,
  labelOffset = 34,
  className,
  rotation = 0,
  tagged = false,
}: {
  labels: string[];
  cx: number;
  cy: number;
  r: number;
  /** Angle of the first label, in degrees (0 = straight up, clockwise positive) */
  startAngle: number;
  /** Degrees between labels */
  step: number;
  /** Ticks are drawn from -span to +span degrees around the first label */
  span: number;
  labelOffset?: number;
  className?: string;
  /** Starting rotation in degrees (an SVG transform, so GSAP can take over from it) */
  rotation?: number;
  /** Draw numbered tags (01, 02...) outside the rim instead of text labels */
  tagged?: boolean;
}) {
  const ticks: number[] = [];
  for (let a = startAngle - span; a <= startAngle + span + step * labels.length; a += 1.5) ticks.push(a);
  const majors = labels.map((_, i) => startAngle + i * step);
  const point = (angle: number, radius: number) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    return [cx + Math.cos(rad) * radius, cy + Math.sin(rad) * radius];
  };

  return (
    <g data-dial-rotor className={className} transform={`rotate(${rotation} ${cx} ${cy})`}>
      <circle cx={cx} cy={cy} r={r} fill="none" className="stroke-foreground/25" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={r - 70} fill="none" className="stroke-foreground/20" strokeWidth={1} strokeDasharray="3 6" />
      {ticks.map((a) => {
        const major = majors.some((m) => Math.abs(m - a) < 0.75);
        const half = Math.round(a / 1.5) % 5 === 0;
        const [x1, y1] = point(a, r);
        const [x2, y2] = point(a, r - (major ? 34 : half ? 20 : 11));
        return (
          <line
            key={a}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            className={major ? "stroke-foreground/70" : "stroke-foreground/30"}
            strokeWidth={major ? 4 : 2}
            strokeLinecap="round"
          />
        );
      })}
      {labels.map((label, i) => {
        const angle = startAngle + i * step;
        if (tagged) {
          const [x, y] = point(angle, r + 70);
          return (
            <g key={label} transform={`translate(${x} ${y}) rotate(${angle - 90})`} data-dial-tag={i}>
              <rect x={-38} y={-27} width={76} height={54} rx={12} className="fill-primary transition-[fill-opacity] duration-300" />
              <text textAnchor="middle" dominantBaseline="central" className="fill-primary-foreground font-mono text-[1.75rem] font-bold">
                {String(i + 1).padStart(2, "0")}
              </text>
            </g>
          );
        }
        const [x, y] = point(angle, r - labelOffset - 40);
        return (
          <text
            key={label}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            transform={`rotate(${angle} ${x} ${y})`}
            className="fill-foreground/60 font-mono text-[1.35rem] uppercase"
          >
            {label}
          </text>
        );
      })}
    </g>
  );
}

export function DialNeedle({ x1, y1, x2, y2, dot }: { x1: number; y1: number; x2: number; y2: number; dot: [number, number] }) {
  return (
    <g aria-hidden>
      <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-foreground" strokeWidth={2.5} />
      <circle cx={dot[0]} cy={dot[1]} r={9} className={cn("fill-background stroke-primary")} strokeWidth={4} />
    </g>
  );
}
