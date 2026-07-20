/**
 * PeriTwin brand mark — two offset rings (patient / twin) sharing one core.
 * Gradient runs Medical Blue → AI Violet, the same flow used on primary CTAs.
 */
export function PeriMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="peri-mark-gradient" x1="4" y1="4" x2="36" y2="36">
          <stop stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--secondary)" />
        </linearGradient>
      </defs>

      {/* Outer ring — the patient across the continuum */}
      <circle
        cx="20"
        cy="20"
        r="15.25"
        stroke="url(#peri-mark-gradient)"
        strokeWidth="1.5"
        opacity="0.45"
      />

      {/* Inner arc — the twin, always one step ahead */}
      <path
        d="M20 6.5a13.5 13.5 0 0 1 0 27"
        stroke="url(#peri-mark-gradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Core — shared clinical memory */}
      <circle cx="20" cy="20" r="4.5" fill="url(#peri-mark-gradient)" />
    </svg>
  )
}
