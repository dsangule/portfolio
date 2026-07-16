export default function BrandMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`brand-mark h-5 w-5 text-fg ${className}`}
    >
      <path
        d="M2 2L10 12L2 22Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
      <path
        d="M21 2L14 8L21 14L13 22"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
    </svg>
  );
}
