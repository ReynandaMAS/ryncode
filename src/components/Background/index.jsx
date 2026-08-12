const Background = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">

      {/* Base dark background */}
      <div className="absolute inset-0 bg-[#06070f]" />

      {/* Subtle radial gradient center glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(139,92,246,0.12),transparent)]" />

      {/* Orb 1 — violet top-left */}
      <div className="orb orb-violet" />

      {/* Orb 2 — cyan bottom-right */}
      <div className="orb orb-cyan" />

      {/* Orb 3 — pink center-right */}
      <div className="orb orb-pink" />

      {/* Orb 4 — indigo top-right (subtle) */}
      <div className="orb orb-indigo" />

      {/* Grid overlay */}
      <div className="grid-bg absolute inset-0 opacity-100" />

      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Vignette edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_50%,transparent_40%,rgba(6,7,15,0.7)_100%)]" />
    </div>
  );
};

export default Background;
