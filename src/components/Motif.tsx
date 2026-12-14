const PETALS = [0, 45, 90, 135, 180, 225, 270, 315]

/** A rosette inspired by the embroidery on northern Nigerian caps and gowns. */
export const Motif = () => (
  <svg className="hero__motif-turn" viewBox="-200 -200 400 400" fill="none" stroke="currentColor" aria-hidden="true">
    {PETALS.map((angle) => (
      <g key={angle} transform={`rotate(${angle})`}>
        <path d="M0 -40 C44 -84 44 -140 0 -186 C-44 -140 -44 -84 0 -40Z" strokeWidth="3" />
        <path d="M0 -64 C24 -94 24 -128 0 -156 C-24 -128 -24 -94 0 -64Z" strokeWidth="2" />
        <path d="M0 -92 L12 -110 L0 -128 L-12 -110Z" fill="currentColor" stroke="none" />
      </g>
    ))}
    <circle r="34" strokeWidth="3" />
    <circle r="192" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
  </svg>
)
