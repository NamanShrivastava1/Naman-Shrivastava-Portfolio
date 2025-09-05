export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 py-8 text-center text-xs text-gray-400">
      <p>
        © {new Date().getFullYear()} Naman — Built with React, Tailwind, and a
        Retro Grid.
      </p>
    </footer>
  );
}
