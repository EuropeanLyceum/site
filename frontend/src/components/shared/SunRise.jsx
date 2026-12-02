import { useId } from "react";

/**
 * Decorative rising sun ("Місто Сонця"): a half disc on the bottom edge with rays and orbit rings.
 * Purely visual — hidden from assistive tech. Size/position it with the wrapper via `style`/`className`.
 */
export default function SunRise({ rays = 24, rings = 3, style, className, glow = true }) {
    const id = useId().replace(/:/g, "");
    const cx = 300, cy = 300, r = 92;
    const rayEls = Array.from({ length: rays + 1 }, (_, i) => {
        const a = Math.PI - (Math.PI * i) / rays; // left → right across the upper half
        const r1 = r + 18, r2 = r + (i % 2 ? 96 : 150);
        return (
            <line key={i}
                  x1={cx + r1 * Math.cos(a)} y1={cy - r1 * Math.sin(a)}
                  x2={cx + r2 * Math.cos(a)} y2={cy - r2 * Math.sin(a)}
                  stroke={`url(#ray-${id})`} strokeWidth={i % 2 ? 3 : 5} strokeLinecap="round" />
        );
    });
    return (
        <svg viewBox="0 0 600 300" aria-hidden="true" focusable="false" style={style} className={className}>
            <defs>
                <radialGradient id={`disc-${id}`} cx="50%" cy="100%" r="100%">
                    <stop offset="0%" stopColor="#FFD27A" />
                    <stop offset="55%" stopColor="#FFB547" />
                    <stop offset="100%" stopColor="#F36F21" />
                </radialGradient>
                <linearGradient id={`ray-${id}`} x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#FFB547" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#F36F21" stopOpacity="0.15" />
                </linearGradient>
                {/* user space so the glow fades to 0 inside the box instead of being cut by its edges */}
                <radialGradient id={`glow-${id}`} gradientUnits="userSpaceOnUse" cx="300" cy="300" r="290">
                    <stop offset="0%" stopColor="#FFB547" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#FFB547" stopOpacity="0" />
                </radialGradient>
            </defs>
            {glow && <rect x="0" y="0" width="600" height="300" fill={`url(#glow-${id})`} />}
            {Array.from({ length: rings }, (_, i) => (
                <path key={i} d={`M ${cx - (r + 190 + i * 46)} ${cy} A ${r + 190 + i * 46} ${r + 190 + i * 46} 0 0 1 ${cx + r + 190 + i * 46} ${cy}`}
                      fill="none" stroke="#FFB547" strokeOpacity={0.22 - i * 0.05} strokeWidth="1.5" strokeDasharray={i === 1 ? "2 8" : undefined} />
            ))}
            {rayEls}
            <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`} fill={`url(#disc-${id})`} />
        </svg>
    );
}
