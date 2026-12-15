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

const VISUAL_BG_MAP = {
  "caristudio-visual": "bg-[#e7edff]",
  "uangjajan-visual": "bg-[#e7f1e9]",
};

export default function ProjectCard({ project }) {
  const visualBgClass = VISUAL_BG_MAP[project.visualClass] || "bg-[#e7edff]";

  return (
    <article className="group">
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} project in a new tab`}
        className="block"
      >
        <div
          className={`project-glow relative h-[74vw] sm:h-[min(56vw,620px)] min-h-[320px] grid place-items-center p-[48px_22px] sm:p-[clamp(42px,7vw,95px)] overflow-hidden border border-line rounded-[17px] sm:rounded-[24px] ${visualBgClass}`}
        >
          <span
            className="absolute left-[22px] top-[22px] z-2 text-muted text-[0.58rem] tracking-[0.1em]"
            aria-hidden="true"
          >
            {project.indexLabel}
          </span>

          <img
            src={project.image}
            alt={project.imageAlt || `${project.title} website interface`}
            className="relative z-1 w-full sm:w-[min(90%,930px)] rounded-[10px] border border-[rgba(15,23,42,0.12)] shadow-[0_30px_60px_rgba(15,23,42,0.16)] transition-all duration-650 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] group-hover:-translate-y-[5px] group-hover:shadow-[0_38px_75px_rgba(15,23,42,0.2)]"
          />

          <span
            className="absolute z-3 top-[18px] right-[18px] w-[48px] h-[48px] grid place-items-center rounded-full bg-white border border-line text-ink transition-all duration-250 group-hover:bg-brand-blue group-hover:text-white group-hover:rotate-[6deg]"
            aria-hidden="true"
          >
            <ArrowUpRight size={22} />
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-[18px] md:gap-[50px] pt-[18px] md:pt-[25px] px-[2px]">
          <div>
            <h3 className="font-display font-semibold text-[clamp(1.7rem,3vw,2.7rem)] tracking-[-0.045em] leading-[1.1]">
              {project.title}
            </h3>
            <p className="max-w-[580px] mt-[10px] text-muted leading-[1.6] text-[0.92rem]">{project.description}</p>
          </div>

          {Array.isArray(project.tags) && project.tags.length > 0 && (
            <ul
              className="flex flex-wrap md:flex-nowrap items-start gap-[7px] list-none"
              aria-label={`${project.title} technologies and roles`}
            >
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="px-[10px] py-[7px] border border-line rounded-full text-muted text-[0.61rem] uppercase tracking-[0.06em] whitespace-nowrap"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </a>
    </article>
  );
}
