import { Link } from "react-router-dom";
import { WaveAnimation } from "./ui/wave-animation";
import heroPic2 from "../assets/hero_pic_2.jpg";

const WireframeDrone = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 80 40" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Body */}
    <line x1="25" y1="20" x2="55" y2="20" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
    {/* Arms */}
    <line x1="30" y1="20" x2="15" y2="12" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
    <line x1="30" y1="20" x2="15" y2="28" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
    <line x1="50" y1="20" x2="65" y2="12" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
    <line x1="50" y1="20" x2="65" y2="28" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
    {/* Rotors */}
    <ellipse cx="15" cy="12" rx="10" ry="3" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
    <ellipse cx="15" cy="28" rx="10" ry="3" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
    <ellipse cx="65" cy="12" rx="10" ry="3" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
    <ellipse cx="65" cy="28" rx="10" ry="3" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
    {/* Center body detail */}
    <polygon points="35,17 45,17 47,20 45,23 35,23 33,20" stroke="currentColor" strokeWidth="0.6" opacity="0.4" fill="none" />
  </svg>
);

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-between pt-32 md:pt-40 pb-16 bg-echo-dark overflow-hidden">

      {/* Background photo */}
      <img
        src={heroPic2}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
        style={{ filter: "saturate(0.8) brightness(0.75)" }}
      />

      {/* Gradient overlays for text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 50% 36%, rgba(4,8,20,0.60) 0%, transparent 100%),
            linear-gradient(to bottom, rgba(4,8,20,0.60) 0%, rgba(4,8,20,0.15) 40%, rgba(4,8,20,0.40) 65%, rgba(4,8,20,0.92) 100%)
          `,
        }}
      />

      {/* Wave — stays above the image and gradient */}
      <div className="absolute inset-x-0 bottom-0 h-[55%]">
        <WaveAnimation />
      </div>

      {/* Wireframe drones */}
      <WireframeDrone className="absolute top-[18%] left-[12%] w-20 md:w-28 text-primary/40 animate-[float_6s_ease-in-out_infinite] z-10" />
      <WireframeDrone className="absolute top-[25%] right-[8%] w-16 md:w-24 text-primary/30 animate-[float_8s_ease-in-out_infinite_1s] z-10" />
      <WireframeDrone className="absolute top-[55%] left-[5%] w-12 md:w-16 text-primary/20 animate-[float_7s_ease-in-out_infinite_2s] z-10" />
      <WireframeDrone className="absolute top-[45%] right-[15%] w-14 md:w-20 text-primary/25 animate-[float_9s_ease-in-out_infinite_0.5s] z-10" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <h1 className="echo-heading-xl text-echo-white mb-6">Radar Made<br />Affordable</h1>

        <p className="max-w-xl mx-auto text-sm md:text-base text-echo-white/70 mb-8 leading-relaxed">
          Leading development of patented next-generation radar systems for autonomous aviation
          and ground-based security applications. Our cutting-edge radar technology delivers
          reliable sense-and-avoid capabilities, ensuring safe operations in both air and ground
          environments.
        </p>

      </div>

      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/technology"
          className="inline-flex items-center gap-2 rounded-full border border-primary px-7 py-3 text-xs font-semibold uppercase tracking-widest text-primary transition-colors duration-200 hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary active:scale-95"
        >
          Explore Technology
        </Link>
        <Link
          to="/applications"
          className="inline-flex items-center gap-2 rounded-full border border-white px-7 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-white hover:text-echo-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-white active:scale-95"
        >
          Explore Applications
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
