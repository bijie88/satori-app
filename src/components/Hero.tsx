export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(220,38,38,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 mb-8 animate-fade-in-up">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs text-muted font-medium tracking-wide uppercase">
            Synthetic Biology × Artificial Intelligence
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight leading-none mb-6 animate-fade-in-up animate-delay-100">
          Engineering the
          <br />
          <span className="gradient-text">Future of Life</span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg sm:text-xl text-muted leading-relaxed mb-10 animate-fade-in-up animate-delay-200">
          SATORI pioneers algal-based innovations and cellular engineering,
          combining cutting-edge synthetic biology with AI to transform cosmetics,
          health, and sustainable manufacturing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-300">
          <a
            href="#services"
            className="rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white hover:bg-accent-light transition-all duration-200 hover:shadow-lg hover:shadow-accent/25"
          >
            Explore Our Platform
          </a>
          <a
            href="#about"
            className="rounded-full border border-border px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-surface-light transition-all duration-200"
          >
            Learn More
          </a>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in-up animate-delay-400">
          {[
            { value: "10M+", label: "Data Points" },
            { value: "50+", label: "Partners" },
            { value: "200+", label: "Publications" },
            { value: "15", label: "Patent Applications" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold gradient-text">
                {stat.value}
              </div>
              <div className="text-xs text-muted mt-1 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
