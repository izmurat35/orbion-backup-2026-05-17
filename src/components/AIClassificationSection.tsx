import { Player } from "@remotion/player";
import { MicroDopplerComposition } from "./ui/MicroDopplerComposition";

const FPS = 30;
const DURATION = FPS * 10; // 10 seconds total (4 × 2.5s scenes)

const AIClassificationSection = () => {
  return (
    <section className="py-12 bg-echo-dark border-t border-echo-navy">
      <div className="echo-container">
        <p className="echo-section-label mb-4">THE SILENCIO ADVANTAGE</p>
        <h3 className="echo-heading-lg text-echo-white mb-6">Embedded AI &amp; Micro-Doppler Classification</h3>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Text */}
          <div>
            <p className="echo-body mb-4">
              Detecting an object in the sky is only half the battle; identifying what it is prevents false alarms.
              Silencio employs advanced, embedded Artificial Intelligence using micro-Doppler analysis.
            </p>
            <p className="echo-body mb-4">
              The radar's smart signal-processing algorithms analyze the unique rotational motion signatures of targets,
              allowing the system to instantly distinguish between a small drone and a bird.
            </p>
            <p className="echo-body">
              Additionally, Silencio utilises a highly specialised angle-of-arrival algorithm to pinpoint the exact
              location, speed, and direction of the target.
            </p>
          </div>

          {/* Remotion Player */}
          <div className="w-full rounded-lg overflow-hidden border border-echo-navy">
            <Player
              component={MicroDopplerComposition}
              durationInFrames={DURATION}
              fps={FPS}
              compositionWidth={640}
              compositionHeight={420}
              style={{ width: "100%", aspectRatio: "640/420" }}
              controls
              loop
              autoPlay
              spaceKeyToPlayOrPause
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIClassificationSection;
