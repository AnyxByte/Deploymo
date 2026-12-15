// Line icons for the 7 service categories (24×24, stroke uses currentColor)
const paths = {
  // concierge bell
  hospitality: (
    <>
      <path d="M3 18h18" />
      <path d="M5 18a7 7 0 0 1 14 0" />
      <path d="M12 8V6" />
      <path d="M10 6h4" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1Z" />
      <path d="M17 9a4 4 0 0 1 0 6" />
      <path d="M8 14l1 5h2.5l-1-4.3" />
    </>
  ),
  // exhibition booth
  booth: (
    <>
      <path d="M3 8h18l-1.5-4h-15Z" />
      <path d="M4 8v12M20 8v12M3 20h18" />
      <path d="M8 20v-6h8v6" />
    </>
  ),
  // three people
  crew: (
    <>
      <circle cx="12" cy="7" r="3" />
      <path d="M6.5 20a5.5 5.5 0 0 1 11 0" />
      <circle cx="5" cy="9" r="2" />
      <path d="M1.5 18a3.5 3.5 0 0 1 4-3.4" />
      <circle cx="19" cy="9" r="2" />
      <path d="M22.5 18a3.5 3.5 0 0 0-4-3.4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V3h6v1" />
      <path d="m9 12 2 2 4-4M9 17h6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

export default function CategoryIcon({ name, size = 26, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name] || paths.crew}
    </svg>
  );
}
