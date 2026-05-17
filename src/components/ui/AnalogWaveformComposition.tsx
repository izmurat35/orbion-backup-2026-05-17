import { useCurrentFrame, useVideoConfig, AbsoluteFill, Sequence } from "remotion";

const C = {
  bg: "#0d1520", navy: "#1a2a3f", blue: "#0066cc", blueLight: "#1a8fff",
  cyan: "#00ccff", white: "#ffffff", gray: "#6b8099",
  orange: "#ff8800", red: "#ff4444", green: "#00dd88",
};

const O = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

function easeOut3(x: number): number { const c = Math.max(0, Math.min(1, x)); return 1 - (1 - c) ** 3; }
function itp(t: number, t0: number, t1: number, a: number, b: number): number {
  return a + (b - a) * easeOut3((t - t0) / (t1 - t0));
}
function lerp(a: number, b: number, t: number): number { return a + (b - a) * Math.max(0, Math.min(1, t)); }

function jaggedPath(wxS: number, wyB: number, len: number, t: number): string {
  if (len < 2) return "";
  let d = "";
  for (let i = 0; i <= Math.floor(len); i++) {
    const y = wyB
      + Math.sin(i * 0.15 + t * 5) * 12
      + Math.sin(i * 0.38 + t * 8) * 8
      + Math.sin(i * 0.83 + t * 3.5) * 6
      + Math.sin(i * 13.7) * 4
      + Math.sin(i * 23.1) * 3;
    d += i === 0 ? `M ${wxS} ${y.toFixed(1)}` : ` L ${wxS + i} ${y.toFixed(1)}`;
  }
  return d;
}

function chirpPath(wxS: number, wyB: number, len: number, totalLen: number, t: number): string {
  if (len < 2) return "";
  let d = "";
  for (let i = 0; i <= Math.floor(len); i++) {
    const freq = 0.07 + (i / totalLen) * 0.21;
    const y = wyB + Math.sin(i * freq + t * 4) * 13;
    d += i === 0 ? `M ${wxS} ${y.toFixed(1)}` : ` L ${wxS + i} ${y.toFixed(1)}`;
  }
  return d;
}

const Drone = ({ cx, cy, accent, t }: { cx: number; cy: number; accent: string; t: number }) => {
  const spin = t * 12;
  return (
    <g>
      <line x1={cx - 18} y1={cy + 22} x2={cx - 18} y2={cy + 36} stroke="#2a3a50" strokeWidth={2} />
      <line x1={cx + 18} y1={cy + 22} x2={cx + 18} y2={cy + 36} stroke="#2a3a50" strokeWidth={2} />
      <line x1={cx - 32} y1={cy + 36} x2={cx + 32} y2={cy + 36} stroke="#2a3a50" strokeWidth={2} />
      <line x1={cx - 48} y1={cy - 14} x2={cx - 95} y2={cy - 33} stroke="#2a3a50" strokeWidth={5} />
      <line x1={cx + 48} y1={cy - 14} x2={cx + 95} y2={cy - 33} stroke="#2a3a50" strokeWidth={5} />
      <rect x={cx - 58} y={cy - 20} width={116} height={40} rx={7} ry={7}
        fill={C.navy} stroke={accent} strokeWidth={2} />
      {([-95, 95] as number[]).map((dx, i) => {
        const rx = cx + dx, ry = cy - 33;
        return (
          <g key={i}>
            <ellipse cx={rx} cy={ry} rx={28} ry={5} fill="#2a3a50" stroke={accent + "55"} strokeWidth={1} />
            <line x1={rx - 26 * Math.cos(spin)} y1={ry - 4 * Math.sin(spin)}
              x2={rx + 26 * Math.cos(spin)} y2={ry + 4 * Math.sin(spin)}
              stroke={accent + "77"} strokeWidth={2} />
            <line x1={rx - 26 * Math.cos(spin + Math.PI / 2)} y1={ry - 4 * Math.sin(spin + Math.PI / 2)}
              x2={rx + 26 * Math.cos(spin + Math.PI / 2)} y2={ry + 4 * Math.sin(spin + Math.PI / 2)}
              stroke={accent + "77"} strokeWidth={2} />
            <circle cx={rx} cy={ry} r={3} fill={accent} />
          </g>
        );
      })}
      <circle cx={cx + 62} cy={cy} r={7} fill="#0a1520" stroke={accent} strokeWidth={1.5} />
      <circle cx={cx + 60} cy={cy - 2} r={2} fill={accent + "aa"} />
    </g>
  );
};

const HudTable = ({ x, y, w, rh, header, rows, border, opacity }: {
  x: number; y: number; w: number; rh: number;
  header: [string, string];
  rows: [string, string, string][];
  border: string;
  opacity: number;
}) => {
  if (opacity <= 0) return null;
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={w} height={rh} fill={C.navy} stroke={border} strokeWidth={1} />
      <text x={x + 8} y={y + rh / 2 + 3} fill={C.white} fontSize={8} fontFamily="monospace" fontWeight="bold">{header[0]}</text>
      <text x={x + w - 8} y={y + rh / 2 + 3} fill={C.white} fontSize={8} fontFamily="monospace" fontWeight="bold" textAnchor="end">{header[1]}</text>
      <line x1={x} y1={y + rh} x2={x + w} y2={y + rh} stroke={border} strokeOpacity={0.4} strokeWidth={0.5} />
      {rows.map(([lbl, val, vc], i) => (
        <g key={i}>
          <rect x={x} y={y + rh + i * rh} width={w} height={rh} fill={i % 2 === 0 ? "#1a2a3fa6" : "#0d1520e6"} />
          <line x1={x} y1={y + rh + (i + 1) * rh} x2={x + w} y2={y + rh + (i + 1) * rh}
            stroke={border} strokeOpacity={0.2} strokeWidth={0.5} />
          <text x={x + 8} y={y + rh + i * rh + rh / 2 + 3} fill={C.white} fontSize={9} fontFamily="monospace">{lbl}</text>
          <text x={x + w - 8} y={y + rh + i * rh + rh / 2 + 3} fill={vc} fontSize={9} fontFamily="monospace" fontWeight="bold" textAnchor="end">{val}</text>
        </g>
      ))}
      <rect x={x} y={y} width={w} height={rh * (1 + rows.length)} fill="none" stroke={border} strokeWidth={1} />
    </g>
  );
};

// ── Scene 1: Legacy Radar System ──────────────────────────────────────────
const SceneLegacy = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const dx = 250, dy = 205, wxS = 320;

  const titleOp  = itp(t, 0,   0.4, 0, 1);
  const droneOp  = itp(t, 0,   0.4, 0, 1);
  const blkOp    = itp(t, 0.3, 0.8, 0, 1);
  const heatOp   = itp(t, 0.5, 1.5, 0, 1);
  const crcOp    = itp(t, 0.7, 1.4, 0, 1);
  const batOp    = itp(t, 0.8, 1.3, 0, 1);
  const wvOp     = itp(t, 1.0, 1.5, 0, 1);
  const wvReveal = itp(t, 1.0, 2.0, 0, 210);
  const noisyOp  = itp(t, 1.8, 2.2, 0, 1);
  const tblOp    = itp(t, 1.6, 2.1, 0, 1);
  const warnOp   = itp(t, 2.3, 2.8, 0, 1);

  const batLvl = lerp(1.0, 0.43, Math.max(0, Math.min(1, (t - 0.8) / 4.0)));
  const batCol = batLvl > 0.65 ? C.green : batLvl > 0.48 ? C.orange : C.red;
  const pulse  = 0.5 + 0.5 * Math.sin(t * 5);
  const bw = 62, bh = 22, batX = 44, batY = 148;

  const wvPath = jaggedPath(wxS, dy, wvReveal, t);
  const wvEndI = Math.floor(wvReveal);
  const wvEndY = dy
    + Math.sin(wvEndI * 0.15 + t * 5) * 12
    + Math.sin(wvEndI * 0.38 + t * 8) * 8
    + Math.sin(wvEndI * 0.83 + t * 3.5) * 6
    + Math.sin(wvEndI * 13.7) * 4
    + Math.sin(wvEndI * 23.1) * 3;

  const traces: [number, number, number, number][] = [
    [dx - 38, dy - 16, dx - 52, dy - 26],
    [dx,      dy - 16, dx,      dy - 30],
    [dx + 36, dy - 16, dx + 50, dy - 25],
    [dx - 38, dy + 16, dx - 50, dy + 27],
    [dx + 36, dy + 16, dx + 50, dy + 26],
  ];

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={640} height={420} viewBox="0 0 640 420" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="heatGlow1" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#ff4600" stopOpacity={0.28 * heatOp} />
            <stop offset="45%"  stopColor="#ff1e00" stopOpacity={0.13 * heatOp} />
            <stop offset="100%" stopColor="#c80000" stopOpacity={0} />
          </radialGradient>
        </defs>

        <ellipse cx={dx} cy={dy} rx={115} ry={95} fill="url(#heatGlow1)" />

        <text x={320} y={34} textAnchor="middle" fill={C.orange} fontSize={11}
          fontFamily="monospace" letterSpacing="1" opacity={titleOp}>
          LEGACY RADAR SYSTEM: THE POWER PROBLEM
        </text>

        <g opacity={droneOp}>
          <Drone cx={dx} cy={dy} accent={C.orange} t={t} />
        </g>

        {/* Legacy radar block inside drone body */}
        <g opacity={blkOp}>
          <rect x={dx - 54} y={dy - 16} width={108} height={32} fill="#080f18" stroke={C.orange} strokeWidth={1.5} />
          <text x={dx} y={dy - 3} textAnchor="middle" fill={C.orange} fontSize={7} fontFamily="monospace" fontWeight="bold">LEGACY RADAR</text>
          <text x={dx} y={dy + 9} textAnchor="middle" fill={C.orange + "cc"} fontSize={7} fontFamily="monospace">WAVEFORM UNIT</text>
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={i} cx={dx - 48 + i * 12} cy={dy + 14} r={1.5} fill={C.orange + "88"} />
          ))}
        </g>

        {/* Circuit heat traces */}
        <g opacity={crcOp}>
          {traces.map(([x1, y1, x2, y2], i) => (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.orange + "55"} strokeWidth={1} />
              <circle cx={x2} cy={y2} r={2.5} fill={C.orange + "99"} />
            </g>
          ))}
        </g>

        {/* Battery */}
        <g opacity={batOp}>
          <rect x={batX} y={batY} width={bw} height={bh} fill={C.navy} stroke={C.gray} strokeWidth={1.5} />
          <rect x={batX + bw} y={batY + bh / 2 - 4} width={5} height={8} fill="#3a4a5a" />
          <rect x={batX + 2} y={batY + 2} width={(bw - 4) * batLvl} height={bh - 4} fill={batCol} />
          <text x={batX + bw / 2} y={batY + bh / 2 + 3} textAnchor="middle" fill={C.white}
            fontSize={8} fontFamily="monospace" fontWeight="bold">
            {Math.round(batLvl * 100)}%
          </text>
          <text x={batX + bw / 2} y={batY - 6} textAnchor="middle" fill={C.gray} fontSize={8} fontFamily="monospace">BATTERY</text>
          <text x={batX + bw / 2} y={batY + bh + 15} textAnchor="middle"
            fill={C.red} fontSize={9} fontFamily="monospace" opacity={batOp * pulse * 0.9}>▼▼</text>
          <text x={batX + bw / 2} y={batY + bh + 27} textAnchor="middle"
            fill={C.red + "cc"} fontSize={7} fontFamily="monospace" opacity={batOp * pulse * 0.9}>HIGH DRAIN</text>
        </g>

        {/* Jagged waveform */}
        {wvOp > 0 && wvReveal > 2 && (
          <g opacity={wvOp}>
            <path d={wvPath} stroke={C.orange} strokeWidth={2} fill="none" />
            <circle cx={wxS + wvEndI} cy={wvEndY} r={4} fill={C.orange} />
          </g>
        )}

        <text x={wxS + 100} y={dy - 30} textAnchor="middle" fill={C.orange}
          fontSize={8} fontFamily="monospace" opacity={noisyOp}>
          ⚡ NOISY / DISTORTED SIGNAL
        </text>

        <HudTable
          x={434} y={58} w={188} rh={22}
          header={["LEGACY APPROACH", "IMPACT"]}
          rows={[
            ["COMPLEX ELECTRONICS", "HIGH POWER",    C.orange],
            ["BULKY WAVEFORM UNIT",  "EXCESS HEAT",  C.red],
            ["DRONE PLATFORM",       "LOW ENDURANCE", C.orange],
          ]}
          border={C.cyan}
          opacity={tblOp}
        />

        <text x={320} y={402} textAnchor="middle" fill={C.red}
          fontSize={9} fontFamily="monospace" opacity={warnOp}>
          ⚠  LEGACY RADAR WAVEFORM GENERATION LIMITS AIRBORNE PERFORMANCE
        </text>
      </svg>
    </AbsoluteFill>
  );
};

// ── Scene 2: Silencio Solution ────────────────────────────────────────────
const SceneSilencio = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const dx = 250, dy = 205;
  const wxS = 320, pllX = 478, pllY = dy, cxS = 497;

  const titleOp   = itp(t, 0,   0.4, 0, 1);
  const droneOp   = itp(t, 0,   0.4, 0, 1);
  const modOp     = itp(t, 0.3, 0.7, 0, 1);
  const wvOp      = itp(t, 0.7, 1.2, 0, 1);
  const wvReveal  = itp(t, 0.7, 1.6, 0, 158);
  const pllOp     = itp(t, 1.5, 2.0, 0, 1);
  const clnOp     = itp(t, 1.8, 2.2, 0, 1);
  const clnReveal = itp(t, 1.8, 2.6, 0, 115);
  const clnLblOp  = itp(t, 2.2, 2.6, 0, 1);
  const tgtOp     = itp(t, 2.4, 2.9, 0, 1);
  const echoOp    = itp(t, 2.9, 3.3, 0, 1);
  const hudOp     = itp(t, 3.0, 3.5, 0, 1);
  const tblOp     = itp(t, 2.5, 3.0, 0, 1);
  const confOp    = itp(t, 3.3, 3.8, 0, 1);

  const pulse = 0.5 + 0.5 * Math.sin(t * 4);
  const rng   = Math.round(lerp(490, 312, Math.max(0, Math.min(1, (t - 2.9) / 1.8))));

  const wvPath  = chirpPath(wxS, dy, wvReveal, 158, t);
  const clnPath = chirpPath(cxS, dy, clnReveal, 115, t);

  const pllAng = t * 2.5;
  const pllArcX1 = pllX + 23 * Math.cos(pllAng);
  const pllArcY1 = pllY + 23 * Math.sin(pllAng);
  const pllArcX2 = pllX + 23 * Math.cos(pllAng + Math.PI * 1.4);
  const pllArcY2 = pllY + 23 * Math.sin(pllAng + Math.PI * 1.4);

  const corners: [number, number, number, number][] = [
    [dx - 38, dy - 13,  1,  1],
    [dx + 38, dy - 13, -1,  1],
    [dx - 38, dy + 13,  1, -1],
    [dx + 38, dy + 13, -1, -1],
  ];

  const hudRows: [string, string, string][] = [
    ["RANGE", `${rng} m`,    C.green],
    ["SPEED", "14.2 m/s",   C.green],
    ["DIR",   "247.3°",     C.cyan],
  ];

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={640} height={420} viewBox="0 0 640 420" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="chirpGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor={C.cyan} />
            <stop offset="100%" stopColor={C.green} stopOpacity={0.87} />
          </linearGradient>
        </defs>

        <text x={320} y={34} textAnchor="middle" fill={C.cyan} fontSize={11}
          fontFamily="monospace" letterSpacing="1" opacity={titleOp}>
          SILENCIO: PROPRIETARY WAVEFORM GENERATION
        </text>

        <g opacity={droneOp}>
          <Drone cx={dx} cy={dy} accent={C.cyan} t={t} />
        </g>

        {/* Silencio module inside drone body */}
        <g opacity={modOp}>
          <rect x={dx - 38} y={dy - 13} width={76} height={26} fill="#071520" stroke={C.cyan} strokeWidth={1.5} />
          <text x={dx} y={dy - 1} textAnchor="middle" fill={C.cyan} fontSize={7} fontFamily="monospace" fontWeight="bold">SILENCIO</text>
          <text x={dx} y={dy + 9} textAnchor="middle" fill={C.blueLight} fontSize={6} fontFamily="monospace">RADAR MODULE</text>
          {corners.map(([cx2, cy2, sx, sy], i) => (
            <path key={i}
              d={`M ${cx2 + sx * 8} ${cy2} L ${cx2} ${cy2} L ${cx2} ${cy2 + sy * 8}`}
              stroke={C.cyan + "88"} strokeWidth={1} fill="none" />
          ))}
        </g>

        {/* Initial chirp waveform */}
        {wvOp > 0 && wvReveal > 2 && (
          <path d={wvPath} stroke={C.cyan} strokeWidth={2.2} fill="none" opacity={wvOp} />
        )}

        {/* SIG Optimizer node */}
        <g opacity={pllOp}>
          <path d={`M ${pllArcX1} ${pllArcY1} A 23 23 0 0 1 ${pllArcX2} ${pllArcY2}`}
            stroke={C.cyan + "55"} strokeWidth={1} fill="none" />
          <circle cx={pllX} cy={pllY} r={17} fill="#0d1a2a" stroke={C.blueLight} strokeWidth={1.5} />
          <text x={pllX} y={pllY + 3} textAnchor="middle" fill={C.blueLight}
            fontSize={8} fontFamily="monospace" fontWeight="bold">SIG</text>
          <text x={pllX} y={pllY + 32} textAnchor="middle" fill={C.blueLight + "99"}
            fontSize={7} fontFamily="monospace">OPTIMIZER</text>
        </g>

        {/* Clean waveform (after optimizer) */}
        {clnOp > 0 && clnReveal > 2 && (
          <path d={clnPath} stroke="url(#chirpGrad2)" strokeWidth={2.5} fill="none" opacity={clnOp} />
        )}

        <text x={cxS + 55} y={dy - 30} textAnchor="middle" fill={C.green}
          fontSize={8} fontFamily="monospace" opacity={clnLblOp}>
          ✓ CLEAN LINEAR WAVEFORM
        </text>

        {/* Target drone */}
        <g opacity={tgtOp}>
          <rect x={556} y={196} width={36} height={18} fill="#1a2030" stroke={C.red} strokeWidth={1.5} />
          <text x={574} y={208} textAnchor="middle" fill={C.red + "cc"} fontSize={6} fontFamily="monospace">TARGET</text>
          <circle cx={574} cy={205} r={22} stroke={C.red} strokeWidth={1} fill="none" strokeDasharray="3,3" />
          <circle cx={574} cy={205} r={28 + pulse * 4} stroke={C.red + "55"} strokeWidth={1} fill="none" strokeDasharray="3,3" />
          <line x1={542} y1={205} x2={606} y2={205} stroke={C.red + "88"} strokeWidth={1} />
          <line x1={574} y1={173} x2={574} y2={237} stroke={C.red + "88"} strokeWidth={1} />
        </g>

        {/* Echo return */}
        {echoOp > 0 && (
          <g>
            <line x1={554} y1={211} x2={wxS} y2={211}
              stroke={C.cyan} strokeWidth={1.5} strokeDasharray="6,5" opacity={echoOp * 0.65} />
            <text x={437} y={225} textAnchor="middle" fill={C.cyan + "99"}
              fontSize={7} fontFamily="monospace" opacity={echoOp}>◀ ECHO RETURN</text>
          </g>
        )}

        {/* HUD mini readout */}
        <g opacity={hudOp}>
          {hudRows.map(([lbl, val, vc], i) => (
            <g key={i}>
              <rect x={44} y={84 + i * 26} width={112} height={20} fill="#1a2a3fd9" />
              <rect x={44} y={84 + i * 26} width={112} height={20} fill="none"
                stroke={C.cyan + "44"} strokeWidth={0.5} />
              <text x={51} y={97 + i * 26} fill={C.gray} fontSize={8} fontFamily="monospace">{lbl}</text>
              <text x={149} y={97 + i * 26} fill={vc} fontSize={9} fontFamily="monospace" fontWeight="bold" textAnchor="end">{val}</text>
            </g>
          ))}
        </g>

        <HudTable
          x={434} y={58} w={188} rh={22}
          header={["SILENCIO METHOD", "RESULT"]}
          rows={[
            ["PROPRIETARY DESIGN", "CLEAN SIGNAL",   C.cyan],
            ["SIGNAL CORRECTION",  "HIGH ACCURACY",  C.cyan],
            ["LOWER POWER",        "EXTENDED RANGE", C.green],
          ]}
          border={C.blue}
          opacity={tblOp}
        />

        <text x={320} y={402} textAnchor="middle" fill={C.green}
          fontSize={9} fontFamily="monospace" opacity={confOp}>
          {"✓  CLEANER SIGNAL  •  LOWER POWER  •  AIR-TO-AIR DETECT & AVOID"}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

// ── Root composition ──────────────────────────────────────────────────────
export const AnalogWaveformComposition = () => {
  const { fps } = useVideoConfig();
  const sceneDur = fps * 5;
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Sequence from={0} durationInFrames={sceneDur}>
        <SceneLegacy />
      </Sequence>
      <Sequence from={sceneDur} durationInFrames={sceneDur}>
        <SceneSilencio />
      </Sequence>
    </AbsoluteFill>
  );
};
