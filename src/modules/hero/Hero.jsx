function ArrowUpRight({ size = 18, className = "" }) {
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

function ArrowDown({ size = 18, className = "" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 4v16m0 0 6-6m-6 6-6-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      className="relative min-h-auto md:min-h-svh max-w-container mx-auto pt-30.5 md:pt-34.5 pb-17.5 md:pb-10.5 px-5.5 md:px-7.5 flex items-center"
      id="top"
      aria-labelledby="hero-heading"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1.28fr)_minmax(320px,0.72fr)] gap-15 lg:gap-[clamp(50px,9vw,130px)] items-center">
        <div className="pb-0 md:pb-[4vh]">
          <div
            className="flex items-center gap-2.25 mb-7 text-muted text-[0.68rem] font-semibold uppercase tracking-[0.12em] hero-item"
            style={{ animationDelay: "0.68s" }}
          >
            <span
              className="w-1.75 h-1.75 rounded-full bg-[#16a36a] shadow-[0_0_0_5px_rgba(22,163,106,0.1)]"
              aria-hidden="true"
            />
            <span>Based in Bekasi, Indonesia</span>
          </div>

          <h1
            id="hero-heading"
            className="font-display font-semibold text-[4rem] sm:text-[clamp(4.2rem,8vw,7.65rem)] leading-[0.93] tracking-[-0.072em] max-w-187.5 hero-item"
            style={{ animationDelay: "0.74s" }}
          >
            Hello, I’m Rafi.
          </h1>

          <p
            className="max-w-165 mt-8.5 text-muted text-[1.05rem] sm:text-[clamp(1.08rem,1.5vw,1.35rem)] leading-[1.65] tracking-[-0.02em] hero-item"
            style={{ animationDelay: "0.8s" }}
          >
            An Informatics graduate and web developer creating{" "}
            <strong className="text-ink font-medium">clean, thoughtful, and user-friendly</strong> digital experiences.
          </p>

          <div
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5 sm:gap-7 mt-9.5 hero-item"
            style={{ animationDelay: "0.86s" }}
          >
            <a
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 min-h-12.5 px-5.5 rounded-full text-[0.85rem] font-semibold bg-brand-blue text-white shadow-[0_8px_24px_rgba(37,99,235,0.22)] transition-all duration-200 hover:bg-brand-blue-dark hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(37,99,235,0.28)]"
              href="#projects"
              aria-label="View selected work in Projects section"
            >
              <span>View selected work</span>
              <ArrowDown />
            </a>

            <a
              className="group inline-flex items-center justify-center sm:justify-start gap-1.75 text-[0.86rem] font-semibold text-ink"
              href="#contact"
              aria-label="Jump to Contact section to work together"
            >
              <span>Let’s work together</span>
              <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.75 group-hover:-translate-y-0.75" />
            </a>
          </div>
        </div>

        <div
          className="group relative justify-self-center lg:justify-self-end w-full max-w-[min(92vw,360px)] lg:max-w-97.5 aspect-square p-4.5 hero-item"
          style={{ animationDelay: "0.8s" }}
        >
          <div className="absolute inset-[9%] rounded-full animate-halo" aria-hidden="true" />
          <div className="portrait-shine relative z-1 w-full h-full p-1.75 border border-[rgba(37,99,235,0.35)] rounded-full bg-white/65 shadow-[0_25px_65px_rgba(15,23,42,0.14)] overflow-hidden transition-all duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.75 group-hover:rotate-[1.5deg] group-hover:shadow-[0_34px_80px_rgba(37,99,235,0.18)]">
            <img
              src="/assets/profile-cartoon.png"
              alt="Illustrated portrait of Rafi Kahfi Yugi"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div
            className="absolute z-2 left-0.5 sm:-left-4 bottom-3 sm:bottom-7 min-w-38.75 px-3.5 py-3 flex flex-col gap-0.75 bg-white/88 border border-line rounded-[10px] shadow-[0_12px_35px_rgba(15,23,42,0.1)] backdrop-blur-[10px] uppercase tracking-[0.09em] text-[0.58rem]"
            aria-label="Role and coordinates"
          >
            <span>Web developer</span>
          </div>
        </div>
      </div>

      <a
        className="hidden md:flex absolute left-7.5 bottom-8.25 items-center gap-3 text-muted uppercase tracking-widest text-[0.61rem] font-semibold"
        href="#projects"
        aria-label="Scroll to projects"
      >
        <span>Scroll to explore</span>
        <i
          className="not-italic grid place-items-center w-7 h-7 border border-line rounded-full bg-white animate-scroll-bob"
          aria-hidden="true"
        >
          <ArrowDown size={15} />
        </i>
      </a>
    </section>
  );
}
