import { motion } from "framer-motion";

const services = [
  {
    title: "Full-Stack Web Development",
    desc: "Building responsive, scalable apps with React, Node.js, and modern databases.",
  },
  {
    title: "UI/UX Design",
    desc: "Crafting user-friendly, visually appealing, and smooth digital experiences.",
  },
  {
    title: "SEO & Performance",
    desc: "Improving visibility, search rankings, and optimizing apps for speed.",
  },
  {
    title: "Learning AIML",
    desc: "Exploring Artificial Intelligence and Machine Learning with Python and Generative AI.",
  },
  {
    title: "Learning DevOps",
    desc: "Hands-on with Docker and Kubernetes for deployment and scalability.",
  },
  {
    title: "Learning Web3",
    desc: "Experimenting with decentralized applications and blockchain technology.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-12">
      <h2 className="mb-6 font-pixel text-sm text-rust">MY SERVICES</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="rounded-lg border border-white/10 bg-ink p-5"
          >
            <h3 className="mb-2 font-pixel text-xs">{s.title}</h3>
            <p className="text-sm text-gray-300">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
