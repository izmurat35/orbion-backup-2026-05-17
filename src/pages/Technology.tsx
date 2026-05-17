import { Player } from "@remotion/player";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import { MicroDopplerComposition } from "@/components/ui/MicroDopplerComposition";
import { PhasedArrayComposition } from "@/components/ui/PhasedArrayComposition";
import { AnalogWaveformComposition } from "@/components/ui/AnalogWaveformComposition";
import { SingleBoardRFComposition } from "@/components/ui/SingleBoardRFComposition";
import { CBandComposition } from "@/components/ui/CBandComposition";
import DataGridHero from "@/components/ui/data-grid-hero";

const FPS = 30;
const DURATION = FPS * 10;


const Technology = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <DataGridHero
          color="#0066cc"
          backgroundColor="#0d1520"
          numBlips={9}
          sweepSpeed={40}
          className="pt-32 pb-16"
        >
          <div className="echo-container max-w-4xl mx-auto text-center">
            <p className="echo-section-label text-primary mb-4">TECHNOLOGY</p>
            <h1 className="echo-heading-xl text-echo-white mb-6">
              How Silencio Works
            </h1>
            <p className="text-base md:text-lg text-echo-white/70 leading-relaxed mx-auto max-w-3xl">
              At Orbion Technologies, we believe that advanced radar capability should not be
              restricted by massive size, high power demands, or prohibitive costs. Silencio is our
              revolutionary, active FMCW radar platform engineered to solve the drone detection
              problem for both airborne operations and ground-based critical infrastructure.
            </p>
            <p className="mt-4 text-base md:text-lg text-echo-white/70 leading-relaxed mx-auto max-w-3xl">
              By challenging traditional radar physics and leveraging patented hardware innovations,
              Silencio achieves high-performance, 360-degree situational awareness in a highly
              compact, low-SWaP (Size, Weight, and Power) package.
            </p>
            <p className="mt-6 text-sm font-semibold tracking-[0.15em] uppercase text-primary">
              Here are the core technological pillars that make Silencio possible:
            </p>
          </div>
        </DataGridHero>

        {/* Pillar 01 — with animation */}
        <div className="echo-container py-10">
          <p className="echo-section-label mb-4">PILLAR 01</p>
          <h2 className="echo-heading-lg text-foreground mb-6">Optimal Operating Frequency</h2>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Text — LEFT */}
            <div>
              <p className="echo-body mb-4">
                Unlike standard commercial radars that operate at high frequencies (like 24 GHz or 77 GHz),
                Silencio operates at a lower frequency band of 5 to 6 GHz. This strategic choice significantly
                reduces signal propagation loss, meaning the radar requires much less power to transmit signals
                over long distances, ensuring extended detection ranges without draining battery life.
              </p>
              <p className="echo-body">
                For defense use cases, our roadmap includes ultra-wideband operation, frequency hopping, and
                coded waveform capability, supporting low probability of intercept (LPI), higher resistance to
                jamming, reduced visibility to enemy receivers, and improved protection against spoofing.
              </p>
            </div>

            {/* Video — RIGHT */}
            <div className="w-full rounded-lg overflow-hidden border border-border">
              <Player
                component={CBandComposition}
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

        {/* Pillar 02 — with animation */}
        <div className="echo-container py-10 border-t border-border">
          <p className="echo-section-label mb-4">PILLAR 02</p>
          <h2 className="echo-heading-lg text-foreground mb-6">Patented Single-Board RF Architecture</h2>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Video — LEFT */}
            <div className="w-full rounded-lg overflow-hidden border border-border">
              <Player
                component={SingleBoardRFComposition}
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

            {/* Text — RIGHT */}
            <div>
              <p className="echo-body">
                Traditionally, radar systems require two separate, bulky antennas: one to transmit (TX) and one to receive (RX). Silencio eliminates this hardware redundancy. Through a patented RF architecture, we successfully integrate both the transmit and receive antennas onto a single printed circuit board. This breakthrough reduces the physical size of the radar by ~40% and its weight by ~20% compared to traditional radar systems.
              </p>
            </div>
          </div>
        </div>

        {/* Pillar 03 — with animation */}
        <div className="echo-container py-10 border-t border-border">
          <p className="echo-section-label mb-4">PILLAR 03</p>
          <h2 className="echo-heading-lg text-foreground mb-6">High-Efficiency Analog Waveform Generation</h2>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="echo-body">
                Military-grade radars generally rely on power-hungry, expensive digital circuitry to generate radar waves. Silencio bypasses this limitation by utilizing a proprietary analog signal generator. This approach produces ultra-clean radar waveforms that perform near the level of advanced digital systems while requiring significantly less energy, typically 3–4 times lower power consumption compared to leading competitors.
              </p>
            </div>

            <div className="w-full rounded-lg overflow-hidden border border-border">
              <Player
                component={AnalogWaveformComposition}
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

        {/* Pillar 04 — with animation */}
        <div className="echo-container py-10 border-t border-border">
          <p className="echo-section-label mb-4">PILLAR 04</p>
          <h2 className="echo-heading-lg text-foreground mb-6">Electronically Steered Phased-Array</h2>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Video — LEFT */}
            <div className="w-full rounded-lg overflow-hidden border border-border">
              <Player
                component={PhasedArrayComposition}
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

            {/* Text — RIGHT */}
            <div>
              <p className="echo-body mb-4">
                Legacy radar systems achieve 360-degree coverage by physically spinning heavy, mechanical
                rotating antennas. Silencio uses a solid-state electronically steered phased-array antenna.
              </p>
              <p className="echo-body mb-4">
                With absolutely no moving parts, a single Silencio module dynamically steers its signal
                to cover a 120° azimuth field of view. The beam is steered electronically by applying
                precise phase shifts across each antenna element, creating constructive interference that
                focuses energy in the desired direction — instantly.
              </p>
              <p className="echo-body">
                By networking multiple modules together on a drone or a ground tripod, Silencio achieves
                seamless, gap-free 360° coverage instantly.
              </p>
            </div>
          </div>
        </div>

        {/* Pillar 05 — with animation */}
        <div className="echo-container py-10 border-t border-border">
          <p className="echo-section-label mb-4">PILLAR 05</p>
          <h2 className="echo-heading-lg text-foreground mb-6">Embedded AI and Micro-Doppler Classification</h2>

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
                Additionally, to compensate for the compact size of the antenna, Silencio utilises a highly specialised
                angle-of-arrival algorithm to pinpoint the exact location, speed, and direction of the target.
              </p>
            </div>

            {/* Remotion animation */}
            <div className="w-full rounded-lg overflow-hidden border border-border">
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

        <FooterSection hideCta hideMadeInEurope />
      </main>
    </div>
  );
};

export default Technology;
