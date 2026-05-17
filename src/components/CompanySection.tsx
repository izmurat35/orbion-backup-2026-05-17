const CompanySection = () => {
  return (
    <section className="py-16 bg-echo-dark">
      <div className="echo-container">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-primary/80 mb-4">Company</p>
          <h2 className="echo-heading-lg text-echo-white mb-6">Orbion Technologies</h2>

          <div className="space-y-6 text-base md:text-lg text-echo-white/70 leading-relaxed">
            <p>
              We are a radar technology company based in Eindhoven, Netherlands, developing the
              Silencio product line for civil and defence aviation markets.
            </p>
            <p>
              Our founding premise is straightforward: the radar performance required for safe
              autonomous aviation and effective counter-UAS operations is not physically constrained
              to large, expensive, high-power units. It is constrained by the design assumptions of
              legacy systems that were never intended for UAV-scale platforms.
            </p>
            <p>
              Silencio is the result of rethinking those assumptions from first principles: a radar
              for the platforms that modern operations actually use.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanySection;
