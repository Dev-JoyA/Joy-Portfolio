// An engraved rosette, like the ones printed on certificates.
// The seed changes the pattern, so each value draws its own seal.
export default function Rosette({ seed = 249, className = "" }) {
  const lobes = 7 + (seed % 6);
  const depth = 13 + (seed % 9);
  const rings = Array.from({ length: 11 }, (_, ring) => {
    const base = 26 + ring * 5.4;
    const phase = ring * (0.12 + seed * 0.0035);
    let d = "";
    for (let i = 0; i <= 240; i++) {
      const a = (i / 240) * Math.PI * 2;
      const r =
        base +
        depth * 0.5 * Math.sin(lobes * a + phase) +
        depth * 0.28 * Math.cos(lobes * 2 * a - phase * 2);
      d += `${i ? "L" : "M"}${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`;
    }
    return d + "Z";
  });

  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" fill="none">
      {rings.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength="1"
          stroke="currentColor"
          strokeWidth="0.7"
          style={{ "--ring": i }}
        />
      ))}
    </svg>
  );
}
