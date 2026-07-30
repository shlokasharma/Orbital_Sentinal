export default function Features() {
  return (
    <section className="py-24 px-8">

      <h2 className="text-4xl font-bold text-center mb-16">
        Why Orbital Sentinel?
      </h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">

        {[
          "Satellite Monitoring",
          "Threat Detection",
          "Digital Twin",
          "AI Decision Engine",
        ].map((item) => (

          <div
            key={item}
            className="bg-[#111827] rounded-2xl p-8 border border-purple-500/20"
          >
            <h3 className="text-xl font-semibold">{item}</h3>
          </div>

        ))}

      </div>

    </section>
  );
}