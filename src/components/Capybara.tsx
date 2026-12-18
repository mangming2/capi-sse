// 옆모습 카피바라 (SVG). 색은 currentColor 대신 CSS 변수로.
export default function Capybara({ className, yuzu = false }: { className?: string; yuzu?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 320 220" role="img" aria-label="카피바라">
      {/* 다리 */}
      <g fill="var(--capy-dark)">
        <rect x="70" y="150" width="26" height="52" rx="12" />
        <rect x="112" y="156" width="24" height="46" rx="12" />
        <rect x="196" y="156" width="24" height="46" rx="12" />
        <rect x="232" y="150" width="26" height="52" rx="12" />
      </g>
      {/* 몸통 */}
      <path d="M40 120 C40 70 90 52 160 52 C220 52 258 66 270 100 L270 150 C270 172 250 180 220 180 L90 180 C58 180 40 160 40 120 Z" fill="var(--capy)" />
      {/* 머리 (네모난 주둥이가 포인트) */}
      <path d="M200 60 C214 34 250 26 282 34 C302 40 312 58 312 84 L312 112 C312 130 300 140 282 140 L246 140 C222 140 204 124 200 100 Z" fill="var(--capy)" />
      {/* 귀 */}
      <ellipse cx="236" cy="34" rx="12" ry="9" fill="var(--capy-dark)" />
      {/* 눈 (졸린 눈) */}
      <path d="M262 66 q8 6 16 0" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* 코 */}
      <ellipse cx="302" cy="74" rx="6" ry="9" fill="var(--ink)" />
      {/* 입 */}
      <path d="M292 116 q8 6 16 0" stroke="var(--capy-dark)" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* 볼 터치 */}
      <ellipse cx="272" cy="96" rx="12" ry="7" fill="#e79a7a" opacity="0.45" />
      {yuzu && (
        <g>
          <circle cx="258" cy="20" r="18" fill="var(--yuzu)" />
          <path d="M258 3 q6 -6 12 -2" stroke="#5b8a2f" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="252" cy="14" r="4" fill="#fff" opacity="0.5" />
        </g>
      )}
    </svg>
  );
}
