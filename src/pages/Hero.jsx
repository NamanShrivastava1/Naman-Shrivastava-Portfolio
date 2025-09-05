import { motion } from "framer-motion";
import { site } from "../data/site";

const techStack = ["React", "Node.js", "Express.js", "MongoDB", "WebSocket"];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6 },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative grid place-items-center py-20 text-center px-4 sm:px-0"
    >
      <motion.div
        className="mb-6 w-20 h-20 rounded flex items-center justify-center bg-ink text-rust font-pixel text-4xl select-none"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
      >
        :)
      </motion.div>

      {/* Heading */}
      <motion.h1
        className="font-pixel text-3xl mb-4"
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={0}
      >
        Hi, I’m Naman Shrivastava!
      </motion.h1>

      {/* Tagline */}
      <motion.p
        className="max-w-md mx-auto text-sm text-gray-300 mb-6"
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={1}
      >
        Always learning, always building — if it challenges me or pays fairly,
        I’m in.
      </motion.p>

      {/* Tech Stack Badges */}
      <motion.div
        className="flex justify-center gap-3 mb-8"
        initial="hidden"
        animate="show"
      >
        {techStack.map((tech, i) => (
          <motion.span
            key={tech}
            className="rounded bg-rust/30 text-xs px-3 py-1 font-pixel select-none"
            variants={fadeUp}
            custom={i + 2}
          >
            {tech}
          </motion.span>
        ))}
      </motion.div>

      {/* Buttons */}
      <motion.div
        className="flex justify-center gap-4 mb-6"
        initial="hidden"
        animate="show"
      >
        <a
          href={site.ctaResume}
          className="nes-btn px-6 py-2 font-pixel text-sm"
          aria-label="View Resume"
        >
          VIEW RESUME
        </a>
        <a
          href={site.ctaHire}
          className="nes-btn is-error px-6 py-2 font-pixel text-sm"
          aria-label="Hire Me"
        >
          HIRE ME
        </a>
      </motion.div>
    </section>
  );
}
