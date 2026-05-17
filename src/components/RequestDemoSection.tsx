const RequestDemoSection = () => {
  return (
    <section className="py-16 bg-echo-dark">
      <div className="echo-container">
        <div className="relative rounded-xl border border-echo-navy bg-gradient-to-r from-echo-navy/80 to-echo-dark/60 px-8 py-10 md:px-12 md:py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <h3 className="echo-heading-md text-foreground mb-3 font-bold">
              Request a Silencio demo
            </h3>
            <p className="echo-body max-w-xl">
              Tell us your use case (airport / port / energy / UAV DAA), operating constraints, and
              integration target. We'll propose a deployment concept and validation plan.
            </p>
          </div>
          <div className="flex gap-4 shrink-0">
            <a
              href="mailto:info@orbiontechnologies.com"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wider px-8 py-3 rounded-full hover:bg-primary/90 transition-colors"
            >
              Email Orbion
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="inline-flex items-center justify-center border border-echo-gray text-foreground font-semibold text-sm uppercase tracking-wider px-8 py-3 rounded-full hover:bg-echo-navy transition-colors"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RequestDemoSection;
