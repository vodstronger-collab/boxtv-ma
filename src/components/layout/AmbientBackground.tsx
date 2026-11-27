export function AmbientBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#07110c]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,155,58,0.18),transparent_52%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(232,163,23,0.1),transparent_48%)]" />
      <div className="marvel-halftone absolute inset-0 opacity-55" />
      <div className="grid-fade absolute inset-0 opacity-35" />
      <div className="animate-orb absolute -left-24 top-24 h-72 w-72 rounded-full bg-[rgba(0,155,58,0.16)] blur-3xl" />
      <div
        className="animate-orb absolute -right-16 bottom-28 h-80 w-80 rounded-full bg-[rgba(232,163,23,0.1)] blur-3xl"
        style={{ animationDelay: "2s" }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(232,163,23,0.45)] to-transparent" />
    </div>
  );
}
