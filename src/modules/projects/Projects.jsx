import Reveal from "../../components/Reveal";
import SectionLabel from "../../components/SectionLabel";
import { projectsData } from "../../constants/projectsData";
import ProjectCard from "./components/ProjectCard";

export default function Projects() {
  return (
    <section
      className="max-w-container mx-auto py-23 md:py-32.5 px-5.5 md:px-7.5 scroll-mt-24"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <Reveal>
        <SectionLabel index="01">Selected work</SectionLabel>
      </Reveal>

      <Reveal className="grid grid-cols-1 md:grid-cols-[1.5fr_0.5fr] gap-6.25 md:gap-20 items-end my-12 md:my-17.5">
        <h2
          id="projects-heading"
          className="font-display font-semibold text-[clamp(2.8rem,5.2vw,5.2rem)] leading-[1.02] tracking-[-0.065em]"
        >
          Projects with purpose,
          <br className="hidden md:inline" />
          built for people.
        </h2>
        <p className="text-muted text-[0.95rem] leading-[1.7]">
          A selection of product experiences designed around clarity, utility, and a strong point of view.
        </p>
      </Reveal>

      <div className="flex flex-col gap-16.25 md:gap-25">
        {projectsData.map((project, index) => (
          <Reveal key={project.id} delay={index === 0 ? 50 : 100}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
