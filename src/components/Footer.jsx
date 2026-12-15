function ArrowUpRight({ size = 16, className = "" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17 17 7M8 7h9v9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Footer({ brandName = "rafikahfi", copyright = "© 2026 rafikahfi. All rights reserved." }) {
  return (
    <footer className="w-full max-w-container min-h-30 mx-auto px-5.5 sm:px-7.5 py-7.5 sm:py-8.75 flex flex-wrap sm:flex-nowrap items-center justify-between gap-5 sm:gap-4 border-t border-line">
      <a
        href="#top"
        className="font-display font-bold text-[1.25rem] tracking-[-0.055em] shrink-0"
        aria-label={`${brandName} back to top`}
      >
        {brandName}
        <span className="text-brand-blue">.</span>
      </a>

      <p className="order-3 sm:order-0 w-full sm:w-auto text-left sm:text-center text-muted text-[0.66rem]">
        {copyright}
      </p>

      <a
        href="#top"
        className="inline-flex items-center gap-1.75 text-muted text-[0.66rem] shrink-0 transition-colors duration-200 hover:text-ink"
        aria-label="Back to top of page"
      >
        <span>Back to top</span>
        <ArrowUpRight size={16} className="-rotate-45" />
      </a>
    </footer>
  );
}
