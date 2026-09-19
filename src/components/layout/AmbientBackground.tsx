export function AmbientBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_50%)]" />
      <div className="marvel-halftone absolute inset-0 opacity-50" />
      <div className="marvel-slash absolute inset-0 opacity-80" />
      <div className="grid-fade absolute inset-0 opacity-30" />
      <div className="animate-orb absolute -left-24 top-20 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      <div
        className="animate-orb absolute -right-16 bottom-32 h-80 w-80 rounded-full bg-white/[0.04] blur-3xl"
        style={{ animationDelay: "2s" }}
      />
      <div className="animate-glow absolute left-1/3 top-1/2 h-48 w-48 rounded-full bg-white/[0.06] blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    </div>
  );
}
