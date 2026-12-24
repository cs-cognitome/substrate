// A small engraved rosette, like the ones printed on certificates.
export default function Rosette({ seed, mark }: { seed: string; mark?: string }) {
  const n = [...seed].reduce((sum, c) => sum + c.charCodeAt(0), 0);
  const petals = 7 + (n % 6);
  const rings = Array.from({ length: 9 }, (_, ring) => {
    const points = Array.from({ length: 181 }, (_, i) => {
      const a = (i / 180) * Math.PI * 2;
      const r = 57 + 9 * Math.sin(petals * a + ring * 0.7) + ring * 3;
      return `${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`;
    });
    return `M${points.join("L")}Z`;
  });
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="w-full">
      <defs>
        <linearGradient id={`ink-${seed}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.1" stopColor="#ff3b1a" />
          <stop offset="0.5" stopColor="#ed1280" />
          <stop offset="0.9" stopColor="#1726ff" />
        </linearGradient>
      </defs>
      <path d={rings.join("")} fill="none" stroke={`url(#ink-${seed})`} strokeWidth="1.3" />
      <text textAnchor="middle" className="font-poster" fontSize="25" fill="#0e0e14">
        {(mark ?? "").split("\n").map((row, i, all) => (
          <tspan key={row} x="100" y={109 + (i - (all.length - 1) / 2) * 26}>{row}</tspan>
        ))}
      </text>
    </svg>
  );
}
