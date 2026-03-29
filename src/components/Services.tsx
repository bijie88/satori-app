const academicServices = [
  {
    name: "Decode Life",
    description: "Cellular network identification and mapping",
    price: "From $2,000",
  },
  {
    name: "Engineering Life",
    description: "Custom cell engineering solutions",
    price: "From $399",
  },
  {
    name: "Design Life",
    description: "AI-powered bioprogramming platform",
    price: "From $1,000",
  },
  {
    name: "Evolve Life",
    description: "High-throughput screening services",
    price: "From $599",
  },
];

const enterpriseServices = [
  {
    name: "Anti-Aging R&D",
    description:
      "Cutting-edge research and development for next-generation anti-aging active ingredients powered by algal biotechnology.",
    tag: "Enterprise",
  },
  {
    name: "Algae-Derived Cosmetic Materials",
    description:
      "Premium bioactive cosmetic ingredients produced through proprietary algal fermentation and extraction processes.",
    tag: "From $500/kg",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 bg-surface/30">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-xs font-medium uppercase tracking-widest text-accent">
            Services
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            What We Offer
          </h2>
          <p className="mt-4 text-muted max-w-2xl mx-auto">
            From academic research support to enterprise-scale biotech solutions,
            we provide end-to-end services for the life sciences.
          </p>
        </div>

        {/* Academic Services */}
        <div className="mb-16">
          <h3 className="text-sm font-medium uppercase tracking-widest text-muted mb-6">
            Academic & Research
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {academicServices.map((s) => (
              <div
                key={s.name}
                className="group rounded-xl border border-border/50 bg-background p-6 hover:border-accent/30 transition-all duration-300"
              >
                <h4 className="font-semibold mb-2">{s.name}</h4>
                <p className="text-sm text-muted mb-4">{s.description}</p>
                <span className="text-sm font-medium text-accent">
                  {s.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Enterprise Services */}
        <div>
          <h3 className="text-sm font-medium uppercase tracking-widest text-muted mb-6">
            Enterprise Solutions
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {enterpriseServices.map((s) => (
              <div
                key={s.name}
                className="relative rounded-2xl border border-accent/20 bg-gradient-to-br from-surface to-background p-8 overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-accent/10 text-accent text-xs font-medium px-3 py-1 rounded-bl-xl">
                  {s.tag}
                </div>
                <h4 className="text-xl font-semibold mb-3">{s.name}</h4>
                <p className="text-sm text-muted leading-relaxed">
                  {s.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 mt-6 text-sm font-medium text-accent hover:text-accent-light transition-colors"
                >
                  Request a Quote
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
