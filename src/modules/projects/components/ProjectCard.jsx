export default function ProjectCard({ project }) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group border border-black bg-brand-red flex w-full sm:w-[calc(50%-1rem)] flex-col rounded-md overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl"
    >
      {/* Full-Bleed Project Image */}
      <div className="w-full aspect-video overflow-hidden bg-black/10">
        <img
          src={project.image}
          alt={`Screenshot preview of ${project.title}`}
          className="w-full h-full block object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      {/* Project Details */}
      <div className="w-full text-center py-4 text-xl">
        <code
          aria-hidden="true"
          className="text-brand-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          &lt;{" "}
        </code>

        <span className="text-brand-cream mx-1">{project.title}</span>

        <code
          aria-hidden="true"
          className="text-brand-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          {" "}
          /&gt;
        </code>
      </div>
    </a>
  );
}
