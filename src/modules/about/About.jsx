import Reveal from "../../components/Reveal";
import SectionLabel from "../../components/SectionLabel";
import AboutContent from "./components/AboutContent";
import Contact from "./components/Contact";
import ProfileSidebar from "./components/ProfileSidebar";

export default function About() {
  return (
    <section className="section about-section" id="about" aria-label="About and connect">
      <Reveal>
        <SectionLabel index="03">About &amp; connect</SectionLabel>
      </Reveal>

      <div className="about-grid">
        <div>
          <AboutContent />
          <Contact />
        </div>

        <ProfileSidebar />
      </div>
    </section>
  );
}
