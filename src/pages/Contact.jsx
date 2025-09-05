import { useState } from "react";
import { motion } from "framer-motion";
import { site } from "../data/site";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState(""); // success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    try {
      const res = await fetch(
        `https://formsubmit.co/${site.socials.emailPure}`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (res.ok) {
        setStatus("Message sent successfully!");
        setStatusType("success");
        e.target.reset();
      } else {
        setStatus("Something went wrong. Try again.");
        setStatusType("error");
      }
    } catch (error) {
      setStatus("Network error. Please try again.");
      setStatusType("error");
    }

    // Auto-hide alert after 5s
    setTimeout(() => {
      setStatus("");
      setStatusType("");
    }, 5000);
  };

  return (
    <section id="contact" className="py-12">
      <h2 className="mb-6 font-pixel text-sm text-rust">TALK TO ME!</h2>
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4 rounded-lg border border-white/10 bg-ink p-5"
      >
        <input
          className="w-full rounded border border-white/10 bg-dusk p-3 text-sm"
          name="name"
          placeholder="Name"
          required
        />
        <input
          className="w-full rounded border border-white/10 bg-dusk p-3 text-sm"
          name="email"
          type="email"
          placeholder="Email"
          required
        />
        <textarea
          className="h-32 w-full rounded border border-white/10 bg-dusk p-3 text-sm"
          name="message"
          placeholder="Message"
          required
        />
        <button className="nes-btn is-success" type="submit">
          SEND
        </button>

        {status && (
          <div
            className={`nes-container is-rounded mt-4 text-center ${
              statusType === "success" ? "is-success" : "is-error"
            }`}
          >
            <p className="text-sm">{status}</p>
          </div>
        )}
      </motion.form>

      <div className="mt-6 flex flex-wrap gap-3 text-xs">
        <a
          className="nes-btn"
          href={site.socials.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        <a
          className="nes-btn"
          href={site.socials.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a
          className="nes-btn"
          href={site.socials.leetcode}
          target="_blank"
          rel="noreferrer"
        >
          LeetCode
        </a>
        <a
          className="nes-btn"
          href={site.socials.instagram}
          target="_blank"
          rel="noreferrer"
        >
          Instagram
        </a>
        <a
          className="nes-btn"
          href={site.socials.x}
          target="_blank"
          rel="noreferrer"
        >
          X.com
        </a>
        <a
          className="nes-btn is-error"
          href={site.socials.gmail}
          target="_blank"
          rel="noreferrer"
        >
          Email
        </a>
      </div>
    </section>
  );
}
