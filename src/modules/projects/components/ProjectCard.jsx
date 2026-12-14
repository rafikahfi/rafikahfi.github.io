function ArrowUpRight({ size = 22, className = "" }) {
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

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} project in a new tab`}
      >
        <div className={`project-visual ${project.visualClass || ""}`}>
          <span className="project-index" aria-hidden="true">
            {project.indexLabel}
          </span>
          <img src={project.image} alt={project.imageAlt || `${project.title} website interface`} />
          <span className="project-arrow" aria-hidden="true">
            <ArrowUpRight size={22} />
          </span>
        </div>

        <div className="project-meta">
          <div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
          {Array.isArray(project.tags) && project.tags.length > 0 && (
            <ul aria-label={`${project.title} technologies and roles`}>
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
        </div>
      </a>
    </article>
  );
}
