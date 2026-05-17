import React from "react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import { TargetingUI } from "@/components/ui/animated-hud-targeting-ui";
import imecLogo from "@/assets/imec.png";
import mitzuidLogo from "@/assets/MITZUID.png";
import eindhovenLogo from "@/assets/eindhoven.png";

const values = [
  {
    title: "Affordable",
    body: "Advanced radar capability should not be reserved for those with defence budgets. We build high-performance systems that commercial operators, small militaries, and infrastructure teams can actually afford.",
  },
  {
    title: "Intelligent",
    body: "Every detection matters. We engineer our systems to deliver accurate, reliable tracking data, because in safety-of-life applications, close enough is never enough.",
  },
  {
    title: "Scalable",
    body: "We build long-term relationships by delivering what we promise: systems that perform in rain, fog, clutter, and high-traffic airspace, day after day, year after year.",
  },
];

const supporters = [
  { name: "imec", logo: imecLogo, imgClass: "max-h-full max-w-full object-contain scale-150" },
  { name: "MIT Zuid", logo: mitzuidLogo, imgClass: "max-h-full max-w-full object-contain" },
  { name: "Eindhoven", logo: eindhovenLogo, imgClass: "max-h-full max-w-full object-contain scale-125" },
];

const Company = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>

        {/* Hero */}
        <section className="bg-echo-dark min-h-screen flex flex-col justify-center pt-24 pb-20 relative overflow-hidden">

          {/* HUD targeting UI background */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <TargetingUI
              pathColor="#0066cc"
              className="opacity-50"
              style={{ width: "min(90vh, 90vw)", height: "auto" } as React.CSSProperties}
            />
          </div>

          {/* Text content */}
          <div className="echo-container max-w-4xl mx-auto text-center relative z-10">
            <h1 className="echo-heading-xl text-echo-white leading-[1.05] mb-10">
              When Airspace<br />
              Is Uncertain,<br />
              <span className="text-primary">We Detect.</span>
            </h1>
          </div>
        </section>

        {/* Our Story */}
        <section className="bg-background py-24">
          <div className="echo-container max-w-3xl mx-auto text-center">
            <p className="echo-section-label mb-6">OUR STORY</p>
            <h2 className="echo-heading-lg text-foreground mb-12">It Started with a Problem</h2>

            <div className="space-y-6 echo-body">
              <p>
                We have all seen it: the rapid expansion of unmanned aviation, autonomous systems
                operating beyond visual line of sight, and airspace growing more complex by the year.
              </p>
              <p>
                The technology to fly was advancing fast. But the technology to detect (to know what
                else was in that airspace) was not keeping up.
              </p>
              <p>
                Legacy radar systems were powerful, but they were also enormous, power-hungry, and
                priced for defence procurements. Commercial UAV operators, small militaries, and
                critical infrastructure teams simply could not access them.
              </p>
              <p>
                The result was a gap: aircraft that could navigate autonomously, but could not
                reliably detect what was around them. Airspace operators that needed persistent
                surveillance, but could not justify the cost of traditional ground radar.
              </p>
              <p>
                Not from a lack of need. From a lack of the right tool.
              </p>
              <p>
                We knew it could be different.
              </p>
              <p>
                So we went back to first principles. We questioned every assumption about how radar
                had to be built: the frequency, the architecture, the signal generation, the antenna
                design. We asked: what does a radar system actually need to do, and what is the most
                efficient way to do it?
              </p>
              <p>
                Orbion Technologies was born from that process.
              </p>
              <p>
                Not to add more radar to the world. But to add the right radar, compact, affordable,
                and capable, exactly where it is needed most.
              </p>
            </div>

            {/* Pull quote */}
            <blockquote className="border-t-2 border-primary pt-12 mt-16 mb-4">
              <p className="text-xl md:text-2xl font-semibold text-foreground leading-relaxed italic">
                "We didn't want to shrink an existing radar.<br />
                We wanted to rethink what a radar needs to be."
              </p>
            </blockquote>
            <p className="text-sm text-muted-foreground mt-4">The Orbion Founders</p>
          </div>
        </section>

        {/* Vision + Mission */}
        <section className="bg-echo-dark py-24 border-t border-echo-navy">
          <div className="echo-container max-w-3xl mx-auto text-center space-y-16">
            <div>
              <p className="echo-section-label text-primary mb-4">OUR VISION</p>
              <p className="text-2xl md:text-3xl font-semibold text-echo-white leading-relaxed">
                To become Europe's leading provider of compact radar systems for safe flight and secure infrastructure.
              </p>
            </div>
            <div className="border-t border-echo-navy pt-16">
              <p className="echo-section-label text-primary mb-4">OUR MISSION</p>
              <p className="text-2xl md:text-3xl font-semibold text-echo-white leading-relaxed">
                Our mission is to make airspace safer with low-SWaP radar built for today's critical challenges.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-background py-24 border-t border-border">
          <div className="echo-container">
            <p className="echo-section-label mb-4">WHAT WE BELIEVE IN</p>
            <h2 className="echo-heading-lg text-foreground mb-3">
              The principles guiding how we design, build, and deploy radar.
            </h2>
            <div className="grid md:grid-cols-3 gap-px bg-border mt-14">
              {values.map((v) => (
                <div key={v.title} className="bg-background p-8">
                  <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-primary mb-4">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Supporters */}
        <section className="bg-echo-light py-24 border-t border-border">
          <div className="echo-container">
            <p className="echo-section-label mb-4">SUPPORTERS AND FUNDING</p>
            <h2 className="echo-heading-md text-foreground mb-3">
              We are grateful for the support that helps accelerate Orbion's development and validation.
            </h2>

            <div className="grid grid-cols-3 gap-8 mt-14">
              {supporters.map((s) => (
                <div key={s.name} className="bg-background border border-border p-6 flex items-center justify-center h-32">
                  <img
                    src={s.logo}
                    alt={s.name}
                    className={s.imgClass}
                  />
                </div>
              ))}
            </div>

            <p className="text-xs text-muted-foreground mt-10">
              Supporters are shown for acknowledgement of support and collaboration.
            </p>
          </div>
        </section>

        {/* Get in touch CTA */}
        <section className="bg-echo-dark py-24 border-t border-echo-navy">
          <div className="echo-container max-w-3xl mx-auto text-center">
            <p className="echo-section-label text-primary mb-4">GET IN TOUCH</p>
            <h2 className="echo-heading-lg text-echo-white mb-6">
              Ready to talk radar?
            </h2>
            <p className="text-base md:text-lg text-echo-white/70 leading-relaxed mb-10">
              Whether you are evaluating Silencio for a specific platform, exploring a partnership,
              or simply want to learn more about what we are building, we would love to hear from you.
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

export default Company;
