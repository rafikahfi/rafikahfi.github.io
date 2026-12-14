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
    <footer className="w-full max-w-(--max) min-h-30 mx-auto px-7.5 py-8.75 flex items-center justify-between gap-4 border-t border-(--line)">
      <a href="#top" className="brand shrink-0" aria-label={`${brandName} back to top`}>
        {brandName}
        <span>.</span>
      </a>
      <p className="text-center">{copyright}</p>
      <a href="#top" className="back-top shrink-0" aria-label="Back to top of page">
        Back to top <ArrowUpRight size={16} />
      </a>
    </footer>
  );
}
