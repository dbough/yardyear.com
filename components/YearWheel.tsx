const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// Sample: St. Augustine in Central Florida (UF/IFAS timing).
const SEASON = ["dorm", "dorm", "up", "grow", "grow", "rain", "rain", "rain", "rain", "grow", "grow", "dorm"] as const;
const FEED = new Set([3, 5, 7, 9]);
const FILL = { dorm: "#d8cc9f", up: "#9cc86a", grow: "#3d8c52", rain: "#2a6b3d" };

export default function YearWheel({ highlight = 3 }: { highlight?: number }) {
  const cx = 160, cy = 160, r1 = 84, r2 = 136;
  const pt = (a: number, r: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  return (
    <svg viewBox="0 0 320 320" role="img" aria-labelledby="wheel-title" className="wheel">
      <title id="wheel-title">A year of lawn care as a wheel: dormant in winter, growing spring through fall, feeding in April, June, August and October</title>
      {MONTHS.map((m, i) => {
        const a0 = (i / 12) * 2 * Math.PI - Math.PI / 2 + 0.014;
        const a1 = ((i + 1) / 12) * 2 * Math.PI - Math.PI / 2 - 0.014;
        const [x0, y0] = pt(a0, r2), [x1, y1] = pt(a1, r2), [x2, y2] = pt(a1, r1), [x3, y3] = pt(a0, r1);
        const am = (a0 + a1) / 2;
        const [lx, ly] = pt(am, (r1 + r2) / 2 + 7);
        const [fx, fy] = pt(am, r1 + 10);
        const light = SEASON[i] === "dorm" || SEASON[i] === "up";
        const [h0x, h0y] = pt(a0, r2 + 9), [h1x, h1y] = pt(a1, r2 + 9);
        return (
          <g key={m}>
            <path d={`M${x0} ${y0}A${r2} ${r2} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r1} ${r1} 0 0 0 ${x3} ${y3}Z`} fill={FILL[SEASON[i]]} />
            <text x={lx} y={ly + 4} textAnchor="middle" className="wl-lbl" fill={light ? "#2a2a14" : "#ffffff"}>{m}</text>
            {FEED.has(i) && <circle cx={fx} cy={fy} r={6} fill="#f2b705" />}
            {i === highlight && (
              <path d={`M${h0x} ${h0y}A${r2 + 9} ${r2 + 9} 0 0 1 ${h1x} ${h1y}`} fill="none" stroke="#f2b705" strokeWidth={6} strokeLinecap="round" />
            )}
          </g>
        );
      })}
      <text x={cx} y={cy - 6} textAnchor="middle" className="wl-center">April</text>
      <text x={cx} y={cy + 16} textAnchor="middle" className="wl-sub">First feeding</text>
    </svg>
  );
}
