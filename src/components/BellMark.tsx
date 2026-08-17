/** 原創的鈴鐺意象標記，用於站徽與裝飾。 */
export function BellMark({
  className = "",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <circle cx="24" cy="23" r="17" fill="var(--color-dora-yellow)" />
      <path
        d="M8 19h32"
        stroke="var(--color-ink)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="29" r="4.2" fill="var(--color-ink)" />
      <path
        d="M24 33v6"
        stroke="var(--color-ink)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle
        cx="24"
        cy="23"
        r="17"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="2.4"
      />
      <circle cx="18" cy="15" r="3" fill="#fff" opacity="0.75" />
    </svg>
  );
}
