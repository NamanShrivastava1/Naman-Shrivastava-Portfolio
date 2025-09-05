/**
 * Animated retro grid background inspired by Magic UI Retro Grid.
 * Renders subtle scanlines + moving diagonal grid.
 */
export const RetroGrid = () => {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* scanlines */}
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-screen"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 2px, transparent 4px)",
        }}
      />
      {/* diagonal moving grid */}
      <div
        className="absolute -inset-[10%] animate-[gridmove_14s_linear_infinite] opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(255,59,48,.3) 1px, transparent 1px), linear-gradient(45deg, rgba(255,59,48,.3) 1px, transparent 1px)",
          backgroundSize: "24px 24px, 24px 24px",
          backgroundPosition: "0 0, 0 0",
        }}
      />
      <style>{`
        @keyframes gridmove {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-24px); }
        }
      `}</style>
      {/* skyline shade */}
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/60 via-dusk/20 to-transparent" />
    </div>
  );
};
