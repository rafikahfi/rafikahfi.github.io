import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#projects", label: "Projects", index: "01" },
  { href: "#about", label: "About Me", index: "02" },
  { href: "#contact", label: "Contact", index: "03" },
];

function MenuIcon({ open }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {open ? (
        <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      )}
    </svg>
  );
}

export default function Navbar({ brandName = "rafikahfi" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="fixed top-2.5 md:top-4.5 left-0 right-0 z-50 px-3 md:px-5.5 animate-nav-in">
        <div
          className={`max-w-container h-14 md:h-16.5 mx-auto px-1.75 md:px-3.5 pl-3.75 md:pl-5.5 flex items-center justify-between border rounded-[18px] transition-all duration-300 ${
            scrolled
              ? "md:h-14.5 bg-white/84 border-line shadow-[0_14px_35px_rgba(15,23,42,0.07)] backdrop-blur-[18px]"
              : "bg-white/88 md:bg-transparent border-line md:border-transparent backdrop-blur-[14px] md:backdrop-blur-none"
          }`}
        >
          <a
            href="#top"
            className="font-display font-bold text-[1.25rem] tracking-[-0.055em] shrink-0"
            aria-label={`${brandName} home`}
            onClick={closeMenu}
          >
            {brandName}
            <span className="text-brand-blue">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative px-4 py-2.75 rounded-full text-[#333842] text-[0.88rem] font-medium transition-colors duration-200 hover:text-brand-blue hover:bg-[#edf3ff] after:content-[''] after:absolute after:left-4 after:right-4 after:bottom-2 after:h-px after:bg-current after:scale-x-0 after:transition-transform after:duration-250 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="grid md:hidden place-items-center w-10.5 h-10.5 border border-line rounded-full bg-white text-ink"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`fixed inset-0 z-40 pt-32.5 px-7 pb-9.5 bg-paper flex flex-col justify-between transition-all duration-250 md:hidden ${
          menuOpen ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-2.5 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
              className="flex items-baseline gap-5 py-5 border-b border-line font-display font-semibold text-[clamp(2.3rem,10vw,4rem)] leading-none tracking-tighter"
            >
              <span className="font-sans text-[0.7rem] font-medium leading-none text-brand-blue tracking-[0.08em]">
                {item.index}
              </span>
              {item.label}
            </a>
          ))}
        </nav>
        <p className="text-muted text-[0.85rem]">Available for thoughtful digital projects.</p>
      </div>
    </>
  );
}
