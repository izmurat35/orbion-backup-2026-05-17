import { Link } from "react-router-dom";
import madeInEu from "@/assets/made_in_eu.jpeg";
import orbionLogo from "@/assets/orbion_logo_1.png";

const FooterSection = ({ hideMadeInEurope = false, hideCta = false }: { hideMadeInEurope?: boolean; hideCta?: boolean }) => {
  return (
    <>
      {/* Made in Europe */}
      {!hideMadeInEurope && (
      <section className="py-6 bg-echo-light">
        <div className="echo-container flex flex-row items-center gap-6">
          <img
            src={madeInEu}
            alt="Made in Europe"
            className="h-32 w-auto flex-shrink-0" />
          <div>
            <h3 className="text-base font-bold text-foreground mb-1">Made in Europe</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              Silencio proudly designs and manufactures its high-quality radars
              in its facilities across Europe.
            </p>
          </div>
        </div>
      </section>
      )}

      {/* CTA Banner */}
      {!hideCta && <section id="contact" className="py-16 bg-echo-dark">
        <div className="echo-container text-center">
          <p className="echo-section-label text-primary mb-4">LEARN WHAT SILENCIO RADAR CAN DO FOR YOU

          </p>
          <Link
            to="/contact"
            className="inline-block bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wider px-10 py-3 hover:bg-primary/90 transition-colors">
            Contact Us
          </Link>
        </div>
      </section>}

      {/* Footer */}
      <footer className="py-10 bg-white border-t border-border">
        <div className="echo-container flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left — brand text */}
          <div className="flex flex-col gap-1 text-left">
            <p className="font-bold text-primary leading-tight text-2xl md:text-3xl">Radar System</p>
            <p className="font-bold text-primary leading-tight text-2xl md:text-3xl">Detect · Avoid · Track</p>
            <p className="font-semibold text-primary/80 leading-snug text-lg md:text-2xl">Affordable, Intelligent, Scalable</p>
          </div>

          {/* Right — logo + copyright + legal links */}
          <div className="flex flex-col items-center gap-2 text-center">
            <Link to="/">
              <div
                className="h-32 aspect-square"
                role="img"
                aria-label="Orbion Technologies"
                style={{
                  maskImage: `url(${orbionLogo})`,
                  maskSize: "contain",
                  maskRepeat: "no-repeat",
                  maskPosition: "center",
                  WebkitMaskImage: `url(${orbionLogo})`,
                  WebkitMaskSize: "contain",
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  backgroundColor: "hsl(210, 100%, 40%)",
                }}
              />
            </Link>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Orbion Technologies. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>);

};

export default FooterSection;