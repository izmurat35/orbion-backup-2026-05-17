import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

const silencioFeatures = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: "Predictive Analytics",
    body: "On-board AI anticipates target trajectories and flags conflict geometries before they become critical, giving autopilots time to manoeuvre safely.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Real-time Processing",
    body: "Ultra-low latency signal processing pipeline delivers threat detections within milliseconds, enabling immediate, safety-of-life collision avoidance decisions.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
    title: "Multi-sensor Fusion",
    body: "Radar tracks fuse seamlessly with ADS-B, optical, and IMU data sources via standard TCP/IP interfaces, improving situational awareness in complex airspace.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Fail-safe Mechanisms",
    body: "Redundant detection pipelines and health monitoring ensure the system defaults to a safe state. Designed to meet emerging BVLoS airworthiness requirements.",
  },
];

const aerodomeFeatures = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.864 4.243A7.5 7.5 0 0119.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 004.5 10.5a7.464 7.464 0 01-1.15 3.993m1.989 3.559A11.209 11.209 0 008.25 10.5a3.75 3.75 0 117.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 01-3.6 9.75m6.633-4.596a18.666 18.666 0 01-2.485 5.33" />
      </svg>
    ),
    title: "Extended Range",
    body: "Ground-optimised FMCW waveforms detect low-altitude intruders, including small commercial drones, at ranges suitable for perimeter and airspace protection of large sites.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    title: "High Accuracy",
    body: "Proprietary angle-of-arrival algorithms deliver precise 3-D location, speed, and heading for every tracked target, supporting rapid, automated response workflows.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      </svg>
    ),
    title: "Weather Adaptation",
    body: "C-Band FMCW radar maintains reliable performance through rain, fog, and low-visibility conditions where optical and acoustic sensors degrade significantly.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    title: "Integrated Command",
    body: "Industry-standard TCP/IP over Gigabit Ethernet with multiple rich-data output formats. Drops into existing UTM, C2, and VMS platforms with minimal integration effort.",
  },
];


const Applications = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>

        {/* Hero */}
        <section className="bg-echo-dark pt-32 pb-16 border-b border-echo-navy">
          <div className="echo-container max-w-4xl mx-auto text-center">
            <p className="echo-section-label text-primary mb-4">APPLICATIONS</p>
            <h1 className="echo-heading-xl text-echo-white mb-6">Our Products</h1>
            <p className="text-base md:text-lg text-echo-white/70 leading-relaxed mx-auto max-w-3xl">
              From airborne detect-and-avoid to ground-based counter-UAS surveillance, Silencio delivers
              enterprise-grade radar performance at a fraction of the size, weight, and cost of legacy systems.
            </p>
          </div>
        </section>


        {/* Product 01 — Silencio DAA */}
        <section id="silencio-daa" className="bg-background py-20 border-b border-border">
          <div className="echo-container">

            {/* Label + heading */}
            <div className="mb-12">
              <p className="echo-section-label mb-3">PRODUCT 01</p>
              <h2 className="echo-heading-lg text-foreground mb-4">Silencio Air Detect &amp; Avoid Radar System</h2>
              <p className="text-sm font-medium text-primary uppercase tracking-wider">
                Advanced collision avoidance technology ensuring safe autonomous navigation in complex environments.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-14 items-start">
              {/* Description */}
              <div>
                <p className="echo-body mb-5">
                  Silencio is a next-generation airborne Detect and Avoid (DAA) radar engineered to deliver
                  safe and affordable airspace awareness for drones. It enables UAVs to perform safe beyond
                  visual line of sight (BVLoS) operations with confidence.
                </p>
                <p className="echo-body mb-8">
                  Silencio can detect and track small drones at ranges beyond <strong>1.5 kilometres</strong> and
                  light aircraft at even greater distances. The radar delivers precise angle and range information
                  that can be fused with other data sources including ADS-B and optical sensors, enabling safer
                  and more reliable BVLoS drone operations across commercial, government, and defence applications.
                </p>

                {/* Spec pills */}
                <div className="flex flex-wrap gap-3 mb-10">
                  {["BVLoS Operations", "C-Band FMCW", "Single-Board RF", "~10 W", "Lower than 850 g", "Gigabit Ethernet"].map((tag) => (
                    <span key={tag} className="px-3 py-1 text-xs font-semibold uppercase tracking-wider border border-primary/30 text-primary bg-primary/5">
                      {tag}
                    </span>
                  ))}
                </div>

              </div>

              {/* Features grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {silencioFeatures.map((f) => (
                  <div key={f.title} className="p-6 border border-border hover:border-primary/40 transition-colors">
                    <div className="text-primary mb-3">{f.icon}</div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-foreground mb-2">{f.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Product 02 — AeroDome */}
        <section id="aerodome" className="bg-echo-light py-20 border-b border-border">
          <div className="echo-container">

            {/* Label + heading */}
            <div className="mb-12">
              <p className="echo-section-label mb-3">PRODUCT 02</p>
              <h2 className="echo-heading-lg text-foreground mb-4">Silencio Ground-Based Air Radar System</h2>
              <p className="text-sm font-medium text-primary uppercase tracking-wider">
                Short-range surveillance radar systems for comprehensive airspace monitoring and traffic management.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-14 items-start">

              {/* Features grid — left on this product */}
              <div className="grid sm:grid-cols-2 gap-6 order-2 lg:order-1">
                {aerodomeFeatures.map((f) => (
                  <div key={f.title} className="p-6 bg-background border border-border hover:border-primary/40 transition-colors">
                    <div className="text-primary mb-3">{f.icon}</div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-foreground mb-2">{f.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.body}</p>
                  </div>
                ))}
              </div>

              {/* Description — right */}
              <div className="order-1 lg:order-2">
                <p className="echo-body mb-5">
                  AeroDome is Orbion Technologies' ground-based surveillance radar, designed for continuous
                  airspace monitoring at airports, seaports, energy facilities, and other critical infrastructure.
                  Built on the same low-SWaP Silencio platform, AeroDome brings affordable, all-weather radar
                  coverage to operators who previously relied on expensive legacy installations.
                </p>
                <p className="echo-body mb-5">
                  The system delivers real-time tracks with precise location, speed, and heading data at very
                  high update rates, supporting rapid, safety-of-life decision processes and enabling immediate
                  automated counter-UAS responses. Multiple AeroDome modules can be networked to deliver
                  seamless 360° perimeter coverage without mechanical rotation.
                </p>
                <p className="echo-body mb-8">
                  With enterprise-grade performance, less power consumption, and a cost up to
                  <strong> 3× lower</strong> than legacy ground radar systems, Silencio makes persistent
                  airspace surveillance accessible for a new generation of operators.
                </p>

                {/* Spec pills */}
                <div className="flex flex-wrap gap-3 mb-10">
                  {["Counter-UAS", "All-Weather", "No Moving Parts", "360° Networked", "TCP/IP Output"].map((tag) => (
                    <span key={tag} className="px-3 py-1 text-xs font-semibold uppercase tracking-wider border border-primary/30 text-primary bg-primary/5">
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-echo-dark py-20">
          <div className="echo-container text-center max-w-3xl mx-auto">
            <p className="echo-section-label text-primary mb-4">READY TO EVALUATE?</p>
            <h2 className="echo-heading-lg text-echo-white mb-6">
              Request a Silencio demonstration
            </h2>
            <p className="text-base md:text-lg text-echo-white/70 leading-relaxed mb-10">
              Tell us your use case (airport, port, energy site, or UAV DAA) along with your
              operating constraints and integration target. Our engineering team will respond within
              one business day.
            </p>
            <a
              href="/contact"
              className="inline-block bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wider px-12 py-4 hover:bg-primary/90 active:scale-[0.98] transition-colors"
            >
              Contact Us
            </a>
          </div>
        </section>

        <FooterSection hideMadeInEurope hideCta />
      </main>
    </div>
  );
};

export default Applications;
