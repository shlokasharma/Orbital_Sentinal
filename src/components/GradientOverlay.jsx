export default function GradientOverlay() {
  return (
    <>
      {/* Main Background */}
      <div className="fixed inset-0 -z-30 bg-[#020617]" />

      {/* Navy Gradient */}
      <div
        className="fixed inset-0 -z-20"
        style={{
          background:
            "radial-gradient(circle at top, rgba(15,23,42,0.9), #020617 65%)",
        }}
      />

      {/* Purple Glow */}
      <div className="fixed top-20 left-20 w-[450px] h-[450px] rounded-full bg-purple-700/15 blur-[180px] -z-10" />

      {/* Blue Glow */}
      <div className="fixed bottom-10 right-20 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[170px] -z-10" />
    </>
  );
}