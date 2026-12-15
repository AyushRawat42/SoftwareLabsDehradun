export default function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="size-8 shrink-0"
      >
        <rect width="32" height="32" rx="8" fill="#2563EB" />
        <path
          d="M9.5 11.5L14 16L9.5 20.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 20.5H22.5"
          stroke="#38BDF8"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="22.5" cy="11.5" r="2.2" fill="#38BDF8" />
      </svg>
      <span className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
        Software <span className="text-[#38BDF8]">Lab</span>
      </span>
    </span>
  );
}
