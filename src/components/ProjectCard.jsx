export default function ProjectCard({ project }) {
  return (
    <div className="rounded-lg border border-white/10 bg-ink p-5 shadow-lg">
      <h3 className="mb-2 font-pixel text-xs">{project.title}</h3>
      <p className="mb-4 text-sm text-gray-300">{project.description}</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded bg-rust/20 px-2 py-1 text-[10px] text-rust"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="flex gap-3">
        {project.demo && (
          <a
            className="nes-btn"
            href={project.demo}
            target="_blank"
            rel="noreferrer"
          >
            Demo
          </a>
        )}
        {project.link && (
          <a
            className="nes-btn is-error"
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            Source
          </a>
        )}
      </div>
    </div>
  );
}
