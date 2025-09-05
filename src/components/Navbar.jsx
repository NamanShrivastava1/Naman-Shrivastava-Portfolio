import React, { useState } from "react";
import { motion } from "framer-motion";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-dusk/70 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" className="font-pixel text-sm tracking-wider">
          Naman Shrivastava
        </a>
        <button
          className="nes-btn is-error ml-4"
          onClick={() => setOpen((v) => !v)}
        >
          MENU
        </button>
      </nav>

      {open && (
        <motion.ul
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          className="mx-auto w-fit space-y-2 border-t border-white/10 bg-dusk px-6 py-3 text-center"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                className="block py-1 text-sm hover:text-rust"
                href={l.href}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </header>
  );
}
