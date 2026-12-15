import { useEffect } from "react";
import SplashScreen from "./components/SplashScreen";
import Navbar from "./components/Navbar";
import Hero from "./modules/hero/Hero";
import Projects from "./modules/projects/Projects";
import Toolkit from "./modules/toolkit/Toolkit";
import About from "./modules/about/About";
import Footer from "./components/Footer";
import { profileMeta } from "./constants/profileData";

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    const revealHashTarget = () => {
      if (!window.location.hash) return;
      const target = document.querySelector(window.location.hash);
      if (!target) return;

      if (target.classList.contains("reveal")) {
        target.classList.add("is-visible");
      }
      target.querySelectorAll(".reveal").forEach((el) => {
        el.classList.add("is-visible");
      });
    };

    const revealInViewport = () => {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
          el.classList.add("is-visible");
        }
      });
      revealHashTarget();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    revealInViewport();

    const handleHashChange = () => {
      revealInViewport();
      revealHashTarget();
    };

    window.addEventListener("scroll", revealInViewport, { passive: true });
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealInViewport);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-paper text-ink font-sans">
      <SplashScreen brandName={profileMeta.brandName} />
      <Navbar brandName={profileMeta.brandName} />

      <main className="flex-1 flex flex-col overflow-x-clip" aria-label="Portfolio content">
        <Hero />
        <Projects />
        <Toolkit />
        <About />
      </main>

      <Footer brandName={profileMeta.brandName} copyright={profileMeta.copyright} />
    </div>
  );
}
