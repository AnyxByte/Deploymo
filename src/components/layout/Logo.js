import Link from "next/link";

// Deploymo team mark: three staff, the front one in a shirt and tie.
// `gap` must match the background behind the logo (it draws the white-space around the front figure).
export function LogoMark({ className = "", gap = "#0B0F19" }) {
  return (
    <svg
      viewBox="0 0 200 150"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="#FDBA74">
        <ellipse cx="58" cy="44" rx="15" ry="19" />
        <path d="M26 136C26 96 40 80 58 78C76 80 90 96 90 136Z" />
        <ellipse cx="142" cy="44" rx="15" ry="19" />
        <path d="M110 136C110 96 124 80 142 78C160 80 174 96 174 136Z" />
      </g>
      <g fill="#F97316" stroke={gap} strokeWidth="10" paintOrder="stroke">
        <ellipse cx="100" cy="50" rx="19" ry="23" />
        <path d="M60 148C60 104 77 87 100 85C123 87 140 104 140 148Z" />
      </g>
      <path
        d="M86 88L100 116L114 88C110 86 105 85 100 85C95 85 90 86 86 88Z"
        fill="#FFF4EC"
      />
      <path
        d="M96 93H104L106 100L102 130L100 134L98 130L94 100Z"
        fill="#0B0F19"
      />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Deploymo home"
      className="flex items-center gap-2.5 text-white no-underline hover:text-white"
    >
      <LogoMark className="h-[30px] w-auto sm:h-[36px]" />
      <span className="mt-1 font-display text-[13px] font-bold leading-none tracking-[0.08em] text-[#FDBA74] sm:text-[15px]">
        DEPLOYMO
      </span>
    </Link>
  );
}
