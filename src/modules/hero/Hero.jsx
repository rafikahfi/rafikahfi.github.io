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
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow hero-item">
            <span className="status-dot" aria-hidden="true" />
            <span>Based in Bekasi, Indonesia</span>
          </div>

          <h1 id="hero-heading" className="hero-item">
            Hello, I’m Rafi.
          </h1>

          <p className="hero-lede hero-item">
            An Informatics graduate and web developer creating <strong>clean, thoughtful, and user-friendly</strong>{" "}
            digital experiences.
          </p>

          <div className="hero-actions hero-item">
            <a className="button primary" href="#projects" aria-label="View selected work in Projects section">
              View selected work <ArrowDown />
            </a>
            <a className="text-link" href="#contact" aria-label="Jump to Contact section to work together">
              Let’s work together <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="portrait-wrap hero-item">
          <div className="portrait-halo" aria-hidden="true" />
          <div className="portrait-frame">
            <img src="/assets/profile-cartoon.png" alt="Illustrated portrait of Rafi Kahfi Yugi" />
          </div>
          <div className="portrait-note" aria-label="Role and coordinates">
            <span>Web developer</span>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#projects" aria-label="Scroll to projects">
        <span>Scroll to explore</span>
        <i aria-hidden="true">
          <ArrowDown size={15} />
        </i>
      </a>
    </section>
  );
}
