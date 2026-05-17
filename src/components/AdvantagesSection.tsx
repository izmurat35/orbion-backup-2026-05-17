import { Cpu, Code, BarChart3, Plug } from "lucide-react";
import mesaRadar from "@/assets/mesa-radar.jpg";
import radarSw from "@/assets/radar-sw.jpg";
import integrationImg from "@/assets/integration_2.jpg";
import RadarAnimation from "./RadarAnimation";

const advantages = [
  {
    icon: Cpu,
    title: "Silencio®",
    description:
      "Silencio's proprietary electronically scanned array (ESA) is a rare technology breakthrough in radar design and manufacturing.",
    detail:
      "A Silencio radar uses common materials arranged in a special way to precisely steer radar energy from a much denser array without phase shifters, moving parts, or maintenance of any kind.",
    image: mesaRadar,
    imagePosition: "right" as const,
  },
  {
    icon: Code,
    title: "Software-Defined Performance",
    description:
      "Silencio's advantages in hardware combine with advanced software development to add features, extend performance, and satisfy more mission requirements.",
    detail:
      "A regular update cadence for on-radar software underscores operational excellence with continuous performance improvements through datalink, a next-generation suite of software tools.",
    image: radarSw,
    imagePosition: "left" as const,
  },
  {
    icon: BarChart3,
    title: "Data Fidelity",
    description:
      "Both human operators and machine AI require data that clarifies a scene with pinpoint accuracy. Mission success is directly related to the quality of data used.",
    detail:
      "Silencio radars generate real-time tracks with precise location details at very high speeds to support rapid, safety-of-life decision processes.",
  },
  {
    icon: Plug,
    title: "Seamless Integration",
    description:
      "Plug into your existing C2 stack. Silencio utilises industry-standard TCP/IP over Gigabit Ethernet with multiple rich-data output options.",
    detail:
      "Sensors, sensor fusion, targeting systems, and command-and-control platforms all benefit from robust integration using standard protocols. Regular software updates delivered over datalink, delivering continuous performance improvements without hardware replacement.",
    image: integrationImg,
    imagePosition: "left" as const,
    containImage: true,
  },
];

const AdvantagesSection = () => {
  return (
    <section id="mesa" className="py-12 bg-background">
      {advantages.map((adv, i) => {
        const hasImage = !!adv.image;
        const imageLeft = adv.imagePosition === "left";

        const textBlock = (
          <div>
            <p className="echo-body mb-4">{adv.description}</p>
            <p className="echo-body">{adv.detail}</p>
          </div>
        );

        const isDataFidelity = adv.title === "Data Fidelity";

        const imageBlock = hasImage ? (
          <div className="w-full max-w-lg mx-auto overflow-hidden rounded-lg aspect-[4/3] bg-slate-900">
            <img
              src={adv.image}
              alt={adv.title}
              className={`w-full h-full ${(adv as any).containImage ? "object-contain" : "object-cover"}`}
            />
          </div>
        ) : isDataFidelity ? (
          <div className="w-full max-w-lg mx-auto h-[384px] relative">
            <RadarAnimation />
          </div>
        ) : null;

        const showTwoCols = hasImage || isDataFidelity;

        return (
          <div key={adv.title} className={`echo-container py-10 ${i > 0 ? "border-t border-border" : ""}`}>
            <p className="echo-section-label mb-4">THE SILENCIO ADVANTAGE</p>
            <h3 className="echo-heading-lg text-foreground mb-6">{adv.title}</h3>

            <div className={`grid gap-10 ${showTwoCols ? `md:grid-cols-2 ${isDataFidelity ? "items-start" : "items-center"}` : "md:grid-cols-1 max-w-3xl"}`}>
              {showTwoCols && imageLeft ? (
                <>{imageBlock}{textBlock}</>
              ) : (
                <>{textBlock}{imageBlock}</>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default AdvantagesSection;
