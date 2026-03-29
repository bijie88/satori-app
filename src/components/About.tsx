export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <span className="text-xs font-medium uppercase tracking-widest text-accent">
              About SATORI
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Where Biology Meets
              <br />
              <span className="gradient-text">Intelligence</span>
            </h2>
            <p className="mt-6 text-muted leading-relaxed">
              SATORI Life Technology stands at the frontier of synthetic biology and
              artificial intelligence. Founded by researchers from world-leading
              institutions, we combine deep domain expertise in algal biology with
              state-of-the-art AI to develop breakthrough solutions for cosmetics,
              health, and sustainable manufacturing.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Our proprietary platform integrates computational biology,
              high-throughput screening, and advanced genetic engineering to
              accelerate the discovery and production of novel bioactive compounds.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                {
                  title: "AI-Driven Discovery",
                  desc: "Machine learning models trained on 10M+ biological data points",
                },
                {
                  title: "Algal Innovation",
                  desc: "Proprietary microalgae strains for sustainable production",
                },
                {
                  title: "Global Network",
                  desc: "50+ research partners across academia and industry",
                },
                {
                  title: "IP Portfolio",
                  desc: "15 patent applications covering core technologies",
                },
              ].map((item) => (
                <div key={item.title}>
                  <h4 className="text-sm font-semibold mb-1">{item.title}</h4>
                  <p className="text-xs text-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative">
            <div className="aspect-square rounded-3xl border border-border/50 bg-surface/50 overflow-hidden flex items-center justify-center">
              {/* Abstract DNA / biotech visual */}
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute w-64 h-64 rounded-full border border-accent/20 animate-[spin_20s_linear_infinite]" />
                <div className="absolute w-48 h-48 rounded-full border border-accent/10 animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute w-32 h-32 rounded-full border border-accent/20 animate-[spin_10s_linear_infinite]" />
                <div className="absolute w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg className="h-8 w-8 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                  </svg>
                </div>
                {/* Floating dots */}
                <div className="absolute top-1/4 right-1/4 w-2 h-2 rounded-full bg-accent/40 animate-pulse" />
                <div className="absolute bottom-1/3 left-1/4 w-2 h-2 rounded-full bg-accent/30 animate-pulse [animation-delay:0.5s]" />
                <div className="absolute top-1/3 left-1/3 w-1.5 h-1.5 rounded-full bg-accent/20 animate-pulse [animation-delay:1s]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
