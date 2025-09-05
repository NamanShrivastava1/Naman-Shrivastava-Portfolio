import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-12">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-6 font-pixel text-sm text-rust"
      >
        LET’S START WITH MY NAME — NAMAN SHRIVASTAVA.
      </motion.h2>
      <ul className="space-y-3 text-sm leading-relaxed text-gray-300">
        <li>
          What I do? Build backends that work, experiment with AI, and dive into
          Python + AIML. Lately, I’ve been exploring Docker, Kubernetes, Web3,
          and advanced backend systems.
        </li>
        <li>
          Passions? Creating things that matter, solving tough problems, and
          pushing myself into new tech like Generative AI and future-driven
          tools.
        </li>
        <li>
          When not coding? Probably gaming, laughing at random memes, tossing
          around wild ideas, or questioning the universe with friends.
        </li>

        <li>
          What I care about? Learning cool stuff, staying ahead of the curve,
          and building things I can be proud to show off.
        </li>
        <li>
          Philosophy? Make it work → make it right → make it fast → make it
          beautiful.
        </li>
      </ul>
    </section>
  );
}
