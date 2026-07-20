/**
 * Synthetic radiograph panel for the workbench mock — a schematic distal femur
 * with the LDFA construction lines drawn on top. Rendered rather than
 * photographed so the measurement overlay reads exactly as the product does.
 */
export function RadiographFigure({ measurement }: { measurement: string }) {
  return (
    <div className="relative h-40 overflow-hidden rounded-lg bg-[#080a12]">
      <svg
        viewBox="0 0 320 160"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <radialGradient id="radiograph-bone" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#e8ecf7" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#8f9bbd" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0b0e18" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft-tissue field */}
        <rect width="320" height="160" fill="#0b0e18" />

        {/* Femoral shaft flaring into the condyles */}
        <path
          d="M142 -10 h36 v70 l22 26 a34 34 0 0 1 -30 52 h-40 a34 34 0 0 1 -30 -52 l22 -26 z"
          fill="url(#radiograph-bone)"
        />

        {/* Anatomic axis */}
        <line x1="160" y1="4" x2="160" y2="126" stroke="var(--primary-fixed-dim)" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.75" />

        {/* Joint line */}
        <line x1="96" y1="126" x2="224" y2="126" stroke="var(--secondary-fixed-dim)" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.75" />

        {/* Measured angle arc */}
        <path d="M160 100 A26 26 0 0 0 186 126" fill="none" stroke="var(--secondary-fixed-dim)" strokeWidth="2" />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="rounded-full border-2 border-secondary/70 bg-black/25 px-unit-4 py-unit-2 font-mono text-[13px] font-bold text-white backdrop-blur-sm">
          {measurement}
        </span>
      </div>
    </div>
  )
}
