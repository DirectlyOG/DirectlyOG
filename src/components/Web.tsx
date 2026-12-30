const rad = (d: number) => (d * Math.PI) / 180;
const pt = (r: number, a: number) => `${(r * Math.cos(rad(a))).toFixed(1)} ${(r * Math.sin(rad(a))).toFixed(1)}`;

/** Quarter cobweb anchored in the top-left corner. Flip with CSS for other corners. */
export function WebCorner({ className = "" }: { className?: string }) {
  const angles = [0, 15, 30, 45, 60, 75, 90];
  const radii = [38, 80, 125, 175, 230, 290];
  return (
    <svg viewBox="0 0 300 300" className={className} fill="none" aria-hidden>
      <g stroke="currentColor" strokeLinecap="round">
        {angles.map((a) => (
          <path key={a} d={`M0 0 L${pt(295, a)}`} strokeWidth="1.2" />
        ))}
        {radii.map((r) => {
          let d = `M${pt(r, 0)}`;
          for (let i = 1; i < angles.length; i++) {
            const mid = (angles[i - 1] + angles[i]) / 2;
            d += ` Q${pt(r * 0.9, mid)} ${pt(r, angles[i])}`;
          }
          return <path key={r} d={d} strokeWidth="1" />;
        })}
      </g>
    </svg>
  );
}

/** Full radial web used by the page transition (strokes draw themselves in). */
export function FullWeb({ className = "" }: { className?: string }) {
  const n = 20;
  const step = 360 / n;
  const radii = [60, 130, 210, 300, 400, 520, 660];
  return (
    <svg viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice" className={className} fill="none" aria-hidden>
      <g stroke="#e9e3ff" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 6px #a78bfa)" }}>
        {Array.from({ length: n }).map((_, i) => (
          <path
            key={i}
            className="wt-draw"
            style={{ animationDelay: `${i * 12}ms` }}
            pathLength={1}
            d={`M0 0 L${pt(900, i * step)}`}
            strokeWidth="2.2"
          />
        ))}
        {radii.map((r, ri) => {
          let d = `M${pt(r, 0)}`;
          for (let i = 1; i <= n; i++) {
            d += ` Q${pt(r * 0.95, (i - 0.5) * step)} ${pt(r, i * step)}`;
          }
          return (
            <path
              key={r}
              className="wt-draw"
              style={{ animationDelay: `${180 + ri * 70}ms` }}
              pathLength={1}
              d={d}
              strokeWidth="1.8"
            />
          );
        })}
      </g>
    </svg>
  );
}
