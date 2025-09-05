import { motion } from "framer-motion";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-12">
      <h2 className="mb-6 font-pixel text-sm text-rust">STUFF I’M PROUD OF</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-lg border border-white/10 bg-ink p-5 shadow-lg"
          >
            <h3 className="mb-2 font-pixel text-xs">{p.title}</h3>
            <p className="mb-4 text-sm text-gray-300">{p.description}</p>
            <div className="mb-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded bg-rust/20 px-2 py-1 text-[10px] text-rust"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <a
                className="nes-btn"
                href={p.demo}
                target="_blank"
                rel="noreferrer"
              >
                VIEW DETAILS
              </a>
              <a
                className="nes-btn is-error"
                href={p.link}
                target="_blank"
                rel="noreferrer"
              >
                SOURCE
              </a>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-6 text-center">
        <a
          className="nes-btn is-primary"
          href="https://github.com/NamanShrivastava1?tab=repositories"
          target="_blank"
          rel="noreferrer"
        >
          SHOW ALL PROJECTS
        </a>
      </div>
    </section>
  );
}
