/**
 * Geometric stand-in for the Divan-e Hafez cover.
 * Replace with <Image src="/hafez-cover.png" ... /> when the asset is ready.
 */

export function HafezCover({ className }: { className?: string }) {
  return (
    <div
      className={`relative aspect-3/4 w-full max-w-[320px] overflow-hidden rounded-[20px] border border-border bg-surface-raised md:max-w-none ${className ?? ""}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-card)" }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 300 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="24"
          y="24"
          width="252"
          height="352"
          rx="12"
          stroke="#4D2526"
          strokeWidth="1.5"
        />
        <rect
          x="40"
          y="40"
          width="220"
          height="320"
          rx="8"
          stroke="#762D2D"
          strokeWidth="1"
          opacity="0.7"
        />
        <circle
          cx="150"
          cy="160"
          r="48"
          stroke="#DDA06E"
          strokeWidth="1.2"
          opacity="0.85"
        />
        <circle
          cx="150"
          cy="160"
          r="28"
          stroke="#E8B88C"
          strokeWidth="1"
          opacity="0.55"
        />
        <path
          d="M150 112c12 18 12 38 0 56c-12-18-12-38 0-56Z"
          stroke="#9C363E"
          strokeWidth="1.2"
          opacity="0.8"
        />
        <path
          d="M102 160c18 12 38 12 56 0c-18-12-38-12-56 0Z"
          stroke="#9C363E"
          strokeWidth="1.2"
          opacity="0.8"
        />
        <path
          d="M70 280c40-24 120-24 160 0"
          stroke="#88655F"
          strokeWidth="1"
          opacity="0.6"
        />
        <path
          d="M80 300c35-16 105-16 140 0"
          stroke="#88655F"
          strokeWidth="1"
          opacity="0.4"
        />
        <text
          x="150"
          y="340"
          textAnchor="middle"
          fill="#DDA06E"
          fontSize="16"
          fontFamily="Vazirmatn, Tahoma, sans-serif"
        >
          دیوان حافظ
        </text>
      </svg>
    </div>
  );
}
