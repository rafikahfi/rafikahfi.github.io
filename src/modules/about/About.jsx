import Reveal from "../../components/Reveal";
import SectionLabel from "../../components/SectionLabel";
import AboutContent from "./components/AboutContent";
import Contact from "./components/Contact";
import ProfileSidebar from "./components/ProfileSidebar";

export default function About() {
  return (
    <section
      className="max-w-container mx-auto pt-23 md:pt-32.5 pb-27.5 md:pb-35 px-5.5 md:px-7.5 scroll-mt-24"
      id="about"
      aria-label="About and connect"
    >
      <Reveal>
        <SectionLabel index="03">About &amp; connect</SectionLabel>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.38fr)_minmax(300px,0.62fr)] gap-15 lg:gap-[clamp(60px,10vw,150px)] pt-12 md:pt-17.5">
        <div>
          <AboutContent />
          <Contact />
        </div>

        <ProfileSidebar />
      </div>
    </section>
  );
}
