import appDefense from "@/assets/app-defense.jpg";
import appGovernment from "@/assets/app-government.jpg";
import appInfrastructure from "@/assets/app-infrastructure.jpg";
import appAirborne from "@/assets/app-airborne.jpg";
import heroBg from "@/assets/hero-bg.jpg";
import eVTOL from "@/assets/eVTOL_vehicle.jpg";
import plane from "@/assets/plane.jpg";
import port from "@/assets/port.jpg";
import marine from "@/assets/marine.jpg";
import airport from "@/assets/airport.jpg";

const baseImages = [
{ src: appDefense, alt: "Tower-mounted radar system" },
{ src: appGovernment, alt: "Portable ISR operations" },
{ src: appInfrastructure, alt: "Critical infrastructure protection" },
{ src: appAirborne, alt: "Airborne radar on UAV" },
{ src: heroBg, alt: "Radar field deployment" },
{ src: eVTOL, alt: "eVTOL vehicle application" },
{ src: plane, alt: "Plane application" },
{ src: port, alt: "Port security application" },
{ src: marine, alt: "Marine application" },
{ src: airport, alt: "Airport security application" },
];

const images = [...baseImages, ...baseImages];


const ImageCarousel = () => {
  return (
    <section className="py-8 bg-echo-dark overflow-hidden">
      <div className="echo-container mb-5">
        <h3 className="echo-heading-md text-echo-white">Silencio Applications</h3>
        <p className="mt-2 max-w-2xl text-sm text-echo-white/60 leading-relaxed">
          These applications represent our development roadmap.
        </p>
      </div>

      <div className="relative">
        <div className="flex gap-3 animate-scroll-left" style={{ width: "max-content" }}>
          {images.map((img, i) =>
          <div key={i} className="w-[160px] sm:w-[220px] md:w-[300px] h-[115px] sm:h-[155px] md:h-[210px] flex-shrink-0 overflow-hidden rounded">
              <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default ImageCarousel;