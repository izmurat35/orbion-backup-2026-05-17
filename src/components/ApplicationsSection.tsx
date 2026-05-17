import appGovernment from "@/assets/app-government.jpg";
import appInfrastructure from "@/assets/app-infrastructure.jpg";
import appAirborne from "@/assets/air_air_photo_1.jpg";
import appDefense from "@/assets/defence_application_1.jpg";

const applications = [
  { title: "Airborne UAV Systems", image: appAirborne },
  { title: "Critical Infrastructure", image: appInfrastructure },
  { title: "Government Applications", image: appGovernment },
  { title: "Defense Applications", image: appDefense },
];

const ApplicationsSection = () => {
  return (
    <section id="applications" className="py-14 bg-echo-light">
      <div className="echo-container">
        <h3 className="echo-heading-lg text-foreground mb-8 text-center">
          Explore Radar Applications
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {applications.map((app) => (
            <a
              key={app.title}
              href="/applications"
              className="group relative aspect-[4/3] overflow-hidden rounded block"
            >
              <img
                src={app.image}
                alt={app.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 app-card-overlay" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h4 className="text-echo-white font-bold text-lg leading-tight mb-2">
                  {app.title}
                </h4>
                <span className="text-primary text-sm font-semibold uppercase tracking-wider group-hover:underline">
                  Explore →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApplicationsSection;
