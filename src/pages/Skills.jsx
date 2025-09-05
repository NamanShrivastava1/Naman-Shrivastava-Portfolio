import { motion } from "framer-motion";

const skills = [
  "JAVA",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "JavaScript",
  "GSAP",
  "React.JS",
  "Node.js",
  "Express.js",
  "EJS",
  "MongoDB",
  "WebSocket",
  "Firebase",
  "Multer",
  "Redis",
  "Git",
  "GitHub",
  "Postman",
];

export default function Skills() {
  return (
    <section id="skills" className="py-12">
      <h2 className="mb-6 font-pixel text-sm text-rust">MY SKILLS</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {skills.map((s, i) => (
          <motion.div
            key={s}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded border border-white/10 bg-ink px-4 py-3 text-center text-xs shadow-md hover:-translate-y-0.5 hover:shadow-lg"
          >
            {s}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
