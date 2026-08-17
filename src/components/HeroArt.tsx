/**
 * 原創的抽象主視覺：一扇半開的門、灑出的光、飄浮的鈴鐺。
 * 純幾何構成，未使用任何官方角色圖像。
 */
export function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 340"
      className={className}
      role="img"
      aria-label="一扇半開的門透出光線，一枚鈴鐺飄浮在旁的抽象插圖"
    >
      <defs>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD900" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFD900" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="doorFace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F6AECB" />
          <stop offset="100%" stopColor="#E58BB0" />
        </linearGradient>
      </defs>

      {/* 背後的光暈 */}
      <circle cx="160" cy="150" r="118" fill="#0095D9" opacity="0.16" />
      <circle cx="160" cy="150" r="86" fill="#0095D9" opacity="0.14" />

      {/* 從門縫灑出的光 */}
      <path d="M196 92 L300 44 L308 250 L196 262 Z" fill="url(#beam)" />

      {/* 門框 */}
      <rect
        x="70"
        y="70"
        width="128"
        height="200"
        rx="12"
        fill="#0b3c5d"
        opacity="0.28"
      />
      {/* 門板 */}
      <rect
        x="62"
        y="62"
        width="128"
        height="200"
        rx="12"
        fill="url(#doorFace)"
        stroke="#14202B"
        strokeWidth="4"
      />
      <rect
        x="76"
        y="76"
        width="100"
        height="80"
        rx="7"
        fill="#fff"
        opacity="0.34"
      />
      {/* 門把 */}
      <circle cx="170" cy="176" r="9" fill="#14202B" />
      <circle cx="167" cy="173" r="3" fill="#fff" opacity="0.6" />

      {/* 地面陰影 */}
      <ellipse cx="130" cy="278" rx="82" ry="9" fill="#14202B" opacity="0.13" />

      {/* 飄浮的鈴鐺 */}
      <g className="animate-float-slow">
        <circle cx="248" cy="142" r="30" fill="#FFD900" />
        <circle
          cx="248"
          cy="142"
          r="30"
          fill="none"
          stroke="#14202B"
          strokeWidth="4"
        />
        <path
          d="M219 135h58"
          stroke="#14202B"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="248" cy="153" r="7" fill="#14202B" />
        <path
          d="M248 160v10"
          stroke="#14202B"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="238" cy="130" r="5" fill="#fff" opacity="0.7" />
      </g>

      {/* 散落的星點 */}
      <circle cx="52" cy="46" r="4" fill="#E60012" opacity="0.75" />
      <circle cx="292" cy="298" r="5" fill="#0095D9" opacity="0.6" />
      <circle cx="36" cy="230" r="3" fill="#FFD900" />
      <circle cx="278" cy="60" r="3" fill="#14202B" opacity="0.35" />
    </svg>
  );
}
