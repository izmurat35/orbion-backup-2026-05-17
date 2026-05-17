import { useCurrentFrame, useVideoConfig, interpolate, AbsoluteFill, Sequence } from "remotion";

const C = {
  bg: "#0d1520", navy: "#1a2a3f", blue: "#0066cc", blueLight: "#1a8fff",
  cyan: "#00ccff", white: "#ffffff", gray: "#6b8099", green: "#00dd88",
};

const O = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

// ── Scene A: Phased-array PCB + electronic beam sweep ─────────────────
const SceneBeamSweep = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const cx = 320, pcbY = 328, NUM = 12, AW = 320, AX0 = cx - AW / 2;
  const BL = 188, bOY = pcbY - 16;

  const titleOp  = interpolate(t, [0, 0.4],   [0, 1],    O);
  const fovOp    = interpolate(t, [0.2, 0.8], [0, 0.11], O);
  const bdOp     = interpolate(t, [0.25, 0.9],[0, 0.5],  O);
  const beamOp   = interpolate(t, [0.15, 0.5],[0, 1],    O);
  const tblOp    = interpolate(t, [0.4, 1.0], [0, 1],    O);
  const pcbOp    = interpolate(t, [0, 0.3],   [0, 1],    O);
  const statusOp = interpolate(t, [1.2, 2.0], [0, 1],    O);

  const P = 1.6;
  const s2 = (t / P) % 2;
  const sf = s2 < 1 ? s2 : 2 - s2;
  const bA = -Math.PI / 2 + (-Math.PI / 3 + sf * (2 * Math.PI / 3));
  const bx = cx + BL * Math.cos(bA);
  const bY = bOY + BL * Math.sin(bA);

  const aS = -Math.PI / 2 - Math.PI / 3, aE = -Math.PI / 2 + Math.PI / 3;
  const ax1 = cx + BL * Math.cos(aS), ay1 = bOY + BL * Math.sin(aS);
  const ax2 = cx + BL * Math.cos(aE), ay2 = bOY + BL * Math.sin(aE);
  const sector = `M ${cx} ${bOY} L ${ax1} ${ay1} A ${BL} ${BL} 0 0 1 ${ax2} ${ay2} Z`;

  const cW = 11 * Math.PI / 180;
  const hx1 = cx + BL * Math.cos(bA - cW), hy1 = bOY + BL * Math.sin(bA - cW);
  const hx2 = cx + BL * Math.cos(bA + cW), hy2 = bOY + BL * Math.sin(bA + cW);

  const lbX = cx + BL * Math.sin(-Math.PI / 3), lbY = bOY - BL * Math.cos(Math.PI / 3);
  const rbX = cx + BL * Math.sin( Math.PI / 3), rbY = bOY - BL * Math.cos(Math.PI / 3);

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={640} height={420} viewBox="0 0 640 420" style={{ position: "absolute", inset: 0 }}>

        <text x={cx} y={35} textAnchor="middle" fill={C.cyan} fontSize={11}
          fontFamily="monospace" letterSpacing="2" opacity={titleOp}>
          SILENCIO: ELECTRONICALLY STEERED PHASED-ARRAY
        </text>

        <path d={sector} fill={C.blue} opacity={fovOp} />

        <line x1={cx} y1={bOY} x2={lbX} y2={lbY}
          stroke={C.blue} strokeWidth={1} strokeDasharray="5,5" opacity={bdOp} />
        <line x1={cx} y1={bOY} x2={rbX} y2={rbY}
          stroke={C.blue} strokeWidth={1} strokeDasharray="5,5" opacity={bdOp} />

        <polygon points={`${cx},${bOY} ${hx1},${hy1} ${hx2},${hy2}`}
          fill={C.cyan} fillOpacity={0.15 * beamOp} />
        <line x1={cx} y1={bOY} x2={bx} y2={bY}
          stroke={C.cyan} strokeWidth={3} opacity={beamOp * 0.95} />
        <circle cx={bx} cy={bY} r={5} fill={C.cyan} opacity={beamOp * 0.85} />

        {/* ── FOV spec table (top-right) ── */}
        {/* header */}
        <rect x={436} y={56} width={186} height={23} fill={C.navy} stroke={C.blue} strokeWidth={1} opacity={tblOp} />
        <text x={444} y={71} fill={C.white} fontSize={8} fontFamily="monospace" fontWeight="bold" opacity={tblOp}>PARAMETER</text>
        <text x={616} y={71} fill={C.white} fontSize={8} fontFamily="monospace" fontWeight="bold" textAnchor="end" opacity={tblOp}>VALUE</text>
        {/* separator */}
        <line x1={436} y1={79} x2={622} y2={79} stroke={C.blue} strokeOpacity={0.4} strokeWidth={0.5} opacity={tblOp} />
        {/* row 1 */}
        <rect x={436} y={79} width={186} height={23} fill={C.navy} fillOpacity={0.65} opacity={tblOp} />
        <line x1={436} y1={102} x2={622} y2={102} stroke={C.blue} strokeOpacity={0.2} strokeWidth={0.5} opacity={tblOp} />
        <text x={444} y={94} fill={C.white} fontSize={9} fontFamily="monospace" opacity={tblOp}>FOV AZIMUTH</text>
        <text x={616} y={94} fill={C.cyan} fontSize={9} fontFamily="monospace" fontWeight="bold" textAnchor="end" opacity={tblOp}>120°</text>
        {/* row 2 */}
        <rect x={436} y={102} width={186} height={23} fill={C.bg} fillOpacity={0.9} opacity={tblOp} />
        <text x={444} y={117} fill={C.white} fontSize={9} fontFamily="monospace" opacity={tblOp}>FOV ELEVATION</text>
        <text x={616} y={117} fill={C.cyan} fontSize={9} fontFamily="monospace" fontWeight="bold" textAnchor="end" opacity={tblOp}>60°</text>
        {/* outer border */}
        <rect x={436} y={56} width={186} height={69} fill="none" stroke={C.blue} strokeWidth={1} opacity={tblOp} />

        {/* PCB */}
        <rect x={AX0 - 14} y={pcbY + 8} width={AW + 28} height={14}
          fill={C.navy} stroke={C.blue} strokeOpacity={0.5} strokeWidth={1} opacity={pcbOp} />
        <text x={cx} y={pcbY + 22} textAnchor="middle" fill={C.gray}
          fontSize={8} fontFamily="monospace" opacity={pcbOp}>SILENCIO PHASED-ARRAY PCB</text>

        {/* Antenna elements */}
        {Array.from({ length: NUM }, (_, i) => {
          const ex = AX0 + i * (AW / (NUM - 1));
          const elOp = interpolate(t, [i * 0.02, 0.3 + i * 0.02], [0, 1], O);
          const ph = ((t * 1.8 - i * Math.sin(bA) * 0.45) % 1 + 1) % 1;
          const bright = 0.45 + 0.55 * Math.abs(Math.sin(ph * Math.PI));
          const a16 = Math.round((0.5 + bright * 0.5) * 255).toString(16).padStart(2, "0");
          const ec = `#1a8fff${a16}`;
          return (
            <g key={i} opacity={elOp}>
              <line x1={ex} y1={pcbY} x2={ex} y2={pcbY - 18} stroke={ec} strokeWidth={1.5} />
              <line x1={ex - 5} y1={pcbY - 18} x2={ex + 5} y2={pcbY - 18} stroke={ec} strokeWidth={1.5} />
              <circle cx={ex} cy={pcbY} r={5} fill={ec} stroke={C.blue} strokeWidth={1} />
            </g>
          );
        })}

        <text x={cx} y={400} textAnchor="middle" fill={C.green}
          fontSize={9} fontFamily="monospace" opacity={statusOp}>
          {"✓  ZERO MOVING PARTS  •  INSTANT ELECTRONIC BEAM STEERING  •  ~10 W"}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

// ── Scene B: 3-module 360° networked coverage ─────────────────────────
const SceneCoverage = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const cx = 320, cy = 228, MR = 72, SR = 118;
  const ringR = SR + MR * 0.52; // ≈155.4

  const titleOp  = interpolate(t, [0, 0.3],   [0, 1], O);
  const hubOp    = interpolate(t, [1.6, 2.1], [0, 1], O);
  const boundOp  = interpolate(t, [1.5, 2.2], [0, 1], O);
  const ringProg = interpolate(t, [2.0, 3.2], [0, 1], O);
  const lbl360   = interpolate(t, [3.0, 3.5], [0, 1], O);
  const confOp   = interpolate(t, [3.3, 3.9], [0, 1], O);

  const mods = [
    { ang: -Math.PI / 2,               col: C.blue,      lbl: "MODULE A" },
    { ang: -Math.PI / 2 + 2*Math.PI/3, col: C.cyan,      lbl: "MODULE B" },
    { ang: -Math.PI / 2 + 4*Math.PI/3, col: C.blueLight, lbl: "MODULE C" },
  ];

  // Animated ring path
  let ringEl: React.ReactNode = null;
  if (ringProg >= 0.995) {
    ringEl = <circle cx={cx} cy={cy} r={ringR} fill="none" stroke={C.green} strokeWidth={2.5} opacity={0.78} />;
  } else if (ringProg > 0) {
    const ea = -Math.PI / 2 + ringProg * 2 * Math.PI;
    const ex = cx + ringR * Math.cos(ea), ey = cy + ringR * Math.sin(ea);
    const la = ringProg > 0.5 ? 1 : 0;
    ringEl = (
      <path d={`M ${cx} ${cy - ringR} A ${ringR} ${ringR} 0 ${la} 1 ${ex} ${ey}`}
        fill="none" stroke={C.green} strokeWidth={2.5} opacity={0.78} />
    );
  }

  // Boundary angle labels at a fixed radius
  const blR = 145;

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={640} height={420} viewBox="0 0 640 420" style={{ position: "absolute", inset: 0 }}>

        <text x={cx} y={33} textAnchor="middle" fill={C.green} fontSize={11}
          fontFamily="monospace" letterSpacing="1" opacity={titleOp}>
          3× NETWORKED MODULES — SEAMLESS 360° COVERAGE
        </text>

        {mods.map((m, i) => {
          const d = i * 0.55;
          const secOp = interpolate(t, [d, d + 0.7],  [0, 0.21], O);
          const modOp = interpolate(t, [d, d + 0.45], [0, 1],    O);
          const mx = cx + MR * Math.cos(m.ang), my = cy + MR * Math.sin(m.ang);

          const aS = m.ang - Math.PI / 3, aE = m.ang + Math.PI / 3;
          const sx1 = mx + SR * Math.cos(aS), sy1 = my + SR * Math.sin(aS);
          const sx2 = mx + SR * Math.cos(aE), sy2 = my + SR * Math.sin(aE);
          const sec = `M ${mx} ${my} L ${sx1} ${sy1} A ${SR} ${SR} 0 0 1 ${sx2} ${sy2} Z`;

          const bd = i * 0.3, bP = 1.3;
          const bsf2 = ((t - bd) / bP) % 2;
          const bsf = Math.max(0, bsf2 < 1 ? bsf2 : 2 - bsf2);
          const bAng = m.ang - Math.PI / 3 + bsf * 2 * Math.PI / 3;
          const beamX = mx + SR * 0.85 * Math.cos(bAng), beamY = my + SR * 0.85 * Math.sin(bAng);

          // 120° label inside sector
          const lR = SR * 0.54;
          const lx = mx + lR * Math.cos(m.ang), ly = my + lR * Math.sin(m.ang);

          // module name label — pushed outward from hub
          const mld = 36;
          const mlx = mx + mld * Math.cos(m.ang), mly = my + mld * Math.sin(m.ang);

          // bearing angle label just outside ring
          const bR = ringR + 16;
          const brx = cx + bR * Math.cos(m.ang), bry = cy + bR * Math.sin(m.ang);
          const bearingDeg = [0, 120, 240][i];

          return (
            <g key={i}>
              <path d={sec} fill={m.col} opacity={secOp} />
              <line x1={mx} y1={my} x2={sx1} y2={sy1} stroke={m.col} strokeWidth={1} strokeDasharray="5,5" opacity={modOp * 0.55} />
              <line x1={mx} y1={my} x2={sx2} y2={sy2} stroke={m.col} strokeWidth={1} strokeDasharray="5,5" opacity={modOp * 0.55} />
              <text x={lx} y={ly + 4} textAnchor="middle" fill={m.col}
                fontSize={10} fontFamily="monospace" fontWeight="bold" opacity={modOp * 0.9}>120°</text>
              <line x1={mx} y1={my} x2={beamX} y2={beamY}
                stroke={m.col} strokeWidth={2} opacity={modOp * 0.8} />
              <circle cx={mx} cy={my} r={15} fill="none" stroke={m.col} strokeWidth={1.5} opacity={modOp} />
              <circle cx={mx} cy={my} r={9} fill={m.col} opacity={modOp} />
              <text x={mlx} y={mly + 4} textAnchor="middle" fill={m.col}
                fontSize={9} fontFamily="monospace" fontWeight="bold" opacity={modOp}>{m.lbl}</text>
              <text x={brx} y={bry + 3} textAnchor="middle" fill={C.gray}
                fontSize={9} fontFamily="monospace" opacity={modOp * 0.85}>{bearingDeg}°</text>
            </g>
          );
        })}

        {/* Boundary angle marks */}
        {[0, 60, 120, 180, 240, 300].map(deg => {
          const rad = deg * Math.PI / 180 - Math.PI / 2;
          return (
            <text key={deg}
              x={cx + blR * Math.cos(rad)} y={cy + blR * Math.sin(rad) + 3}
              textAnchor="middle" fill={C.gray} fontSize={8}
              fontFamily="monospace" opacity={boundOp * 0.5}>{deg}°</text>
          );
        })}

        {/* Hub spokes */}
        {mods.map((m, i) => {
          const mx = cx + MR * Math.cos(m.ang), my = cy + MR * Math.sin(m.ang);
          return (
            <line key={i} x1={cx} y1={cy} x2={mx} y2={my}
              stroke={C.green} strokeOpacity={0.45} strokeWidth={1}
              strokeDasharray="4,4" opacity={hubOp} />
          );
        })}

        <circle cx={cx} cy={cy} r={10} fill={C.green} opacity={hubOp} />
        <text x={cx} y={cy + 3} textAnchor="middle" fill={C.bg}
          fontSize={7} fontFamily="monospace" fontWeight="bold"
          opacity={hubOp * (1 - lbl360)}>HUB</text>

        {ringEl}

        <text x={cx} y={cy + 7} textAnchor="middle" fill={C.green}
          fontSize={17} fontFamily="monospace" fontWeight="bold" opacity={lbl360}>360°</text>

        <text x={cx} y={405} textAnchor="middle" fill={C.green}
          fontSize={10} fontFamily="monospace" fontWeight="bold" opacity={confOp}>
          {"◉  GAP-FREE 360° SITUATIONAL AWARENESS ACHIEVED"}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

// ── Root composition ──────────────────────────────────────────────────
export const PhasedArrayComposition = () => {
  const { fps } = useVideoConfig();
  const sceneDur = fps * 5; // 5 s per scene

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Sequence from={0} durationInFrames={sceneDur}>
        <SceneBeamSweep />
      </Sequence>
      <Sequence from={sceneDur} durationInFrames={sceneDur}>
        <SceneCoverage />
      </Sequence>
    </AbsoluteFill>
  );
};
