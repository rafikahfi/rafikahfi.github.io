import Reveal from "../../components/Reveal";
import SectionLabel from "../../components/SectionLabel";
import { projectsData } from "../../constants/projectsData";
import ProjectCard from "./components/ProjectCard";

export default function Projects() {
  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-heading">
      <Reveal>
        <SectionLabel index="01">Selected work</SectionLabel>
      </Reveal>

      <Reveal className="section-heading-row">
        <h2 id="projects-heading">
          Projects with purpose,
          <br />
          built for people.
        </h2>
        <p>A selection of product experiences designed around clarity, utility, and a strong point of view.</p>
      </Reveal>

      <div className="project-list">
        {projectsData.map((project, index) => (
          <Reveal key={project.id} delay={index === 0 ? 50 : 100}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
