import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill, Sequence } from "remotion";

// Site palette
const C = {
  bg: "#0d1520",
  navy: "#1a2a3f",
  blue: "#0066cc",
  blueLight: "#1a8fff",
  cyan: "#00ccff",
  white: "#ffffff",
  gray: "#6b8099",
  orange: "#ff8800",
  green: "#00dd88",
  red: "#ff4444",
};

const clamp = (v: number) => ({ extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const, easing: Easing.bezier(0.16, 1, 0.3, 1) });

// ── Scene 1: Radar sweep + target appears ──────────────────────────────────
const SceneRadar = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sweepAngle = (frame / fps) * 180; // 180 deg/s
  const blipOpacity = interpolate(frame, [30, 45], [0, 1], clamp(0));
  const labelOpacity = interpolate(frame, [45, 60], [0, 1], clamp(0));
  const sweepRad = (sweepAngle * Math.PI) / 180;

  // Blip position (fixed relative to centre)
  const blipX = 160 + 90 * Math.cos(0.9);
  const blipY = 160 - 90 * Math.sin(0.9);

  // Sweep trail
  const trailGrad = `conic-gradient(from ${sweepAngle - 60}deg at 50% 50%, transparent 0deg, ${C.blue}22 50deg, ${C.blueLight}55 60deg, transparent 61deg)`;

  return (
    <AbsoluteFill style={{ background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      {/* Title */}
      <div style={{ color: C.gray, fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        RADAR ACQUISITION
      </div>

      <svg width={320} height={320} viewBox="0 0 320 320">
        {/* Range rings */}
        {[40, 80, 120].map((r) => (
          <circle key={r} cx={160} cy={160} r={r} fill="none" stroke={C.navy} strokeWidth={1} />
        ))}
        {/* Cross hairs */}
        <line x1={160} y1={30} x2={160} y2={290} stroke={C.navy} strokeWidth={0.5} />
        <line x1={30} y1={160} x2={290} y2={160} stroke={C.navy} strokeWidth={0.5} />

        {/* Sweep glow (rotated rect trick via transform) */}
        <line
          x1={160} y1={160}
          x2={160 + 130 * Math.cos(sweepRad - Math.PI / 2)}
          y2={160 + 130 * Math.sin(sweepRad - Math.PI / 2)}
          stroke={C.blueLight} strokeWidth={2} opacity={0.9}
        />
        {/* Sweep trail arcs */}
        {[10, 20, 35, 50].map((deg, idx) => {
          const trailRad = (( sweepAngle - deg) * Math.PI) / 180 - Math.PI / 2;
          return (
            <line key={idx}
              x1={160} y1={160}
              x2={160 + 130 * Math.cos(trailRad)}
              y2={160 + 130 * Math.sin(trailRad)}
              stroke={C.blue} strokeWidth={1.5} opacity={0.15 - idx * 0.03}
            />
          );
        })}

        {/* Target blip */}
        <circle cx={blipX} cy={blipY} r={6} fill={C.orange} opacity={blipOpacity} />
        <circle cx={blipX} cy={blipY} r={12} fill="none" stroke={C.orange} strokeWidth={1} opacity={blipOpacity * 0.4} />
        <circle cx={blipX} cy={blipY} r={20} fill="none" stroke={C.orange} strokeWidth={0.5} opacity={blipOpacity * 0.2} />

        {/* Centre dot */}
        <circle cx={160} cy={160} r={3} fill={C.blue} />

        {/* Label */}
        <text x={blipX + 16} y={blipY - 6} fill={C.orange} fontSize={10} fontFamily="monospace" opacity={labelOpacity}>
          TGT-01
        </text>
        <text x={blipX + 16} y={blipY + 8} fill={C.gray} fontSize={9} fontFamily="monospace" opacity={labelOpacity}>
          UNIDENTIFIED
        </text>
      </svg>

      <div style={{ marginTop: 16, color: C.orange, fontSize: 13, fontFamily: "monospace", letterSpacing: "0.15em", opacity: labelOpacity }}>
        ⚠ UNKNOWN TARGET DETECTED
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 2: Micro-Doppler waveform analysis ───────────────────────────────
const SceneAnalysis = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = interpolate(frame, [0, fps * 0.8], [0, 1], clamp(0));
  const scanLine = interpolate(frame, [0, fps * 1.6], [0, 280], clamp(0));

  // Generate waveform points for two signatures
  const droneWave = Array.from({ length: 60 }, (_, i) => {
    const x = 20 + i * (280 / 60);
    const t = (i / 60) * Math.PI * 8;
    const y = 60 + Math.sin(t) * 22 + Math.sin(t * 3.1) * 10 + Math.sin(t * 5.7) * 5;
    return `${x},${y}`;
  }).join(" ");

  const birdWave = Array.from({ length: 60 }, (_, i) => {
    const x = 20 + i * (280 / 60);
    const t = (i / 60) * Math.PI * 2.5;
    const y = 60 + Math.sin(t) * 18 + Math.sin(t * 2) * 4;
    return `${x},${y}`;
  }).join(" ");

  return (
    <AbsoluteFill style={{ background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", padding: "0 40px" }}>
      <div style={{ color: C.cyan, fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 20, fontFamily: "monospace" }}>
        MICRO-DOPPLER ANALYSIS
      </div>

      {/* Drone waveform */}
      <div style={{ width: "100%", marginBottom: 20, opacity: reveal }}>
        <div style={{ color: C.gray, fontSize: 10, fontFamily: "monospace", marginBottom: 6, letterSpacing: "0.1em" }}>
          SIGNATURE A: ROTOR HARMONICS
        </div>
        <svg width="100%" viewBox="0 0 320 80" style={{ display: "block" }}>
          <rect x={0} y={0} width={320} height={80} fill={C.navy} rx={4} />
          <polyline points={droneWave} fill="none" stroke={C.blue} strokeWidth={1.5} />
          {/* scan line */}
          <line x1={Math.min(scanLine, 300)} y1={0} x2={Math.min(scanLine, 300)} y2={80} stroke={C.cyan} strokeWidth={1} opacity={0.6} />
        </svg>
      </div>

      {/* Bird waveform */}
      <div style={{ width: "100%", marginBottom: 24, opacity: reveal }}>
        <div style={{ color: C.gray, fontSize: 10, fontFamily: "monospace", marginBottom: 6, letterSpacing: "0.1em" }}>
          SIGNATURE B: WING BEAT PATTERN
        </div>
        <svg width="100%" viewBox="0 0 320 80" style={{ display: "block" }}>
          <rect x={0} y={0} width={320} height={80} fill={C.navy} rx={4} />
          <polyline points={birdWave} fill="none" stroke={C.green} strokeWidth={1.5} />
          <line x1={Math.min(scanLine, 300)} y1={0} x2={Math.min(scanLine, 300)} y2={80} stroke={C.cyan} strokeWidth={1} opacity={0.6} />
        </svg>
      </div>

      {/* AI status */}
      <div style={{ color: C.cyan, fontSize: 12, fontFamily: "monospace", letterSpacing: "0.12em", opacity: interpolate(frame, [fps * 1.2, fps * 1.5], [0, 1], clamp(0)) }}>
        ◈ AI PROCESSING ROTATIONAL SIGNATURES...
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 3: Classification result ────────────────────────────────────────
const SceneClassify = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const droneIn = interpolate(frame, [0, fps * 0.5], [0, 1], clamp(0));
  const birdIn = interpolate(frame, [fps * 0.3, fps * 0.8], [0, 1], clamp(0));
  const resultIn = interpolate(frame, [fps * 1.0, fps * 1.4], [0, 1], clamp(0));
  const barFill = interpolate(frame, [fps * 1.0, fps * 1.8], [0, 100], clamp(0));

  return (
    <AbsoluteFill style={{ background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <div style={{ color: C.cyan, fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 28, fontFamily: "monospace" }}>
        AI CLASSIFICATION
      </div>

      <div style={{ display: "flex", gap: 32, marginBottom: 28 }}>
        {/* Drone card */}
        <div style={{ width: 140, padding: 16, background: C.navy, borderRadius: 8, border: `1px solid ${C.blue}`, opacity: droneIn, textAlign: "center" }}>
          {/* Drone icon (SVG) */}
          <svg width={60} height={36} viewBox="0 0 80 40" style={{ margin: "0 auto 10px" }}>
            <line x1={25} y1={20} x2={55} y2={20} stroke={C.blue} strokeWidth={1.5} />
            <line x1={30} y1={20} x2={15} y2={12} stroke={C.blue} strokeWidth={1} />
            <line x1={30} y1={20} x2={15} y2={28} stroke={C.blue} strokeWidth={1} />
            <line x1={50} y1={20} x2={65} y2={12} stroke={C.blue} strokeWidth={1} />
            <line x1={50} y1={20} x2={65} y2={28} stroke={C.blue} strokeWidth={1} />
            <ellipse cx={15} cy={12} rx={10} ry={3} stroke={C.blueLight} strokeWidth={1} fill="none" />
            <ellipse cx={15} cy={28} rx={10} ry={3} stroke={C.blueLight} strokeWidth={1} fill="none" />
            <ellipse cx={65} cy={12} rx={10} ry={3} stroke={C.blueLight} strokeWidth={1} fill="none" />
            <ellipse cx={65} cy={28} rx={10} ry={3} stroke={C.blueLight} strokeWidth={1} fill="none" />
            <polygon points="35,17 45,17 47,20 45,23 35,23 33,20" stroke={C.blue} strokeWidth={0.8} fill="none" />
          </svg>
          <div style={{ color: C.blue, fontSize: 13, fontFamily: "monospace", fontWeight: "bold", letterSpacing: "0.1em" }}>DRONE</div>
          <div style={{ color: C.blueLight, fontSize: 10, fontFamily: "monospace", marginTop: 4 }}>UAS / ROTOR CLASS</div>
        </div>

        {/* VS */}
        <div style={{ color: C.gray, fontSize: 18, fontFamily: "monospace", alignSelf: "center", opacity: Math.min(droneIn, birdIn) }}>VS</div>

        {/* Bird card */}
        <div style={{ width: 140, padding: 16, background: C.navy, borderRadius: 8, border: `1px solid ${C.gray}44`, opacity: birdIn, textAlign: "center" }}>
          <svg width={60} height={36} viewBox="0 0 80 40" style={{ margin: "0 auto 10px" }}>
            <path d="M 40 20 Q 30 10 15 15 Q 25 20 40 20" stroke={C.gray} strokeWidth={1.2} fill={C.gray + "33"} />
            <path d="M 40 20 Q 50 10 65 15 Q 55 20 40 20" stroke={C.gray} strokeWidth={1.2} fill={C.gray + "33"} />
            <circle cx={40} cy={20} r={3} fill={C.gray} />
            <path d="M 40 20 Q 45 22 50 20" stroke={C.gray} strokeWidth={1} fill="none" />
          </svg>
          <div style={{ color: C.gray, fontSize: 13, fontFamily: "monospace", fontWeight: "bold", letterSpacing: "0.1em" }}>BIRD</div>
          <div style={{ color: C.gray, fontSize: 10, fontFamily: "monospace", marginTop: 4 }}>ORGANIC / AVIAN</div>
        </div>
      </div>

      {/* Confidence bar */}
      <div style={{ width: 280, opacity: resultIn }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ color: C.gray, fontSize: 10, fontFamily: "monospace" }}>DRONE CONFIDENCE</span>
          <span style={{ color: C.blue, fontSize: 10, fontFamily: "monospace" }}>{Math.round(barFill)}%</span>
        </div>
        <div style={{ height: 6, background: C.navy, borderRadius: 3, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${barFill}%`, background: `linear-gradient(90deg, ${C.blue}, ${C.cyan})`, borderRadius: 3 }} />
        </div>
      </div>

      <div style={{ marginTop: 20, color: C.green, fontSize: 12, fontFamily: "monospace", letterSpacing: "0.15em", opacity: interpolate(frame, [fps * 1.7, fps * 2.0], [0, 1], clamp(0)) }}>
        ✓ CLASSIFICATION COMPLETE: UAS CONFIRMED
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 4: Target data lock ──────────────────────────────────────────────
const SceneLock = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = (start: number) => interpolate(frame, [start, start + fps * 0.4], [0, 1], clamp(0));
  const crosshairScale = interpolate(frame, [0, fps * 0.5], [2, 1], clamp(0));
  const ringOpacity = interpolate(frame, [0, fps * 0.6], [0, 1], clamp(0));
  const pulse = interpolate(frame % (fps * 0.8), [0, fps * 0.4, fps * 0.8], [1, 1.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <div style={{ color: C.green, fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        ANGLE-OF-ARRIVAL LOCK
      </div>

      <div style={{ position: "relative", width: 200, height: 200, marginBottom: 20 }}>
        <svg width={200} height={200} viewBox="0 0 200 200" style={{ position: "absolute", inset: 0 }}>
          {/* Crosshair */}
          <g transform={`translate(100,100) scale(${crosshairScale})`}>
            <circle cx={0} cy={0} r={30} fill="none" stroke={C.green} strokeWidth={1.5} opacity={ringOpacity} />
            <circle cx={0} cy={0} r={50 * pulse} fill="none" stroke={C.green} strokeWidth={0.5} opacity={ringOpacity * 0.4} />
            <line x1={-45} y1={0} x2={-18} y2={0} stroke={C.green} strokeWidth={1.5} />
            <line x1={18} y1={0} x2={45} y2={0} stroke={C.green} strokeWidth={1.5} />
            <line x1={0} y1={-45} x2={0} y2={-18} stroke={C.green} strokeWidth={1.5} />
            <line x1={0} y1={18} x2={0} y2={45} stroke={C.green} strokeWidth={1.5} />
            {/* Corner brackets */}
            {[[-60, -60], [60, -60], [-60, 60], [60, 60]].map(([cx, cy], i) => (
              <g key={i} transform={`translate(${cx},${cy}) rotate(${i * 90})`}>
                <polyline points="0,-12 0,0 12,0" fill="none" stroke={C.green} strokeWidth={1.5} />
              </g>
            ))}
            {/* Target dot */}
            <circle cx={0} cy={0} r={4} fill={C.green} opacity={ringOpacity} />
          </g>
        </svg>
      </div>

      {/* Data readout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 32px", opacity: enter(fps * 0.5) }}>
        {[
          ["BEARING", "247.3°"],
          ["SPEED", "14.2 m/s"],
          ["ALTITUDE", "38 m AGL"],
          ["RANGE", "312 m"],
          ["AZ. ACCURACY", "±0.4°"],
          ["EL. ACCURACY", "±0.6°"],
        ].map(([label, value], i) => (
          <div key={i} style={{ opacity: enter(fps * 0.5 + i * fps * 0.08) }}>
            <div style={{ color: C.gray, fontSize: 9, fontFamily: "monospace", letterSpacing: "0.12em" }}>{label}</div>
            <div style={{ color: C.white, fontSize: 13, fontFamily: "monospace", fontWeight: "bold" }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, color: C.green, fontSize: 11, fontFamily: "monospace", letterSpacing: "0.2em", opacity: enter(fps * 1.5) }}>
        ◉ TARGET LOCATION CONFIRMED
      </div>
    </AbsoluteFill>
  );
};

// ── Root composition ───────────────────────────────────────────────────────
export const MicroDopplerComposition = () => {
  const { fps } = useVideoConfig();
  const sceneDuration = fps * 2.5; // 2.5 seconds per scene

  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: "monospace" }}>
      <Sequence from={0} durationInFrames={sceneDuration}>
        <SceneRadar />
      </Sequence>
      <Sequence from={sceneDuration} durationInFrames={sceneDuration}>
        <SceneAnalysis />
      </Sequence>
      <Sequence from={sceneDuration * 2} durationInFrames={sceneDuration}>
        <SceneClassify />
      </Sequence>
      <Sequence from={sceneDuration * 3} durationInFrames={sceneDuration}>
        <SceneLock />
      </Sequence>
    </AbsoluteFill>
  );
};
