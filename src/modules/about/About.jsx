import Reveal from "../../components/Reveal";
import SectionLabel from "../../components/SectionLabel";
import AboutContent from "./components/AboutContent";
import Contact from "./components/Contact";
import ProfileSidebar from "./components/ProfileSidebar";

export default function About() {
  return (
    <section
      className="max-w-container mx-auto pt-[92px] md:pt-[130px] pb-[110px] md:pb-[140px] px-[22px] md:px-[30px] scroll-mt-24"
      id="about"
      aria-label="About and connect"
    >
      <Reveal>
        <SectionLabel index="03">About &amp; connect</SectionLabel>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.38fr)_minmax(300px,0.62fr)] gap-[60px] lg:gap-[clamp(60px,10vw,150px)] pt-[48px] md:pt-[70px]">
        <div>
          <AboutContent />
          <Contact />
        </div>

        <ProfileSidebar />
      </div>
    </section>
  );
}
