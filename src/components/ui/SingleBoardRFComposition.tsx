import { useCurrentFrame, useVideoConfig, AbsoluteFill, Sequence } from "remotion";

const C = {
  bg: "#0d1520", navy: "#1a2a3f", blue: "#0066cc", blueLight: "#1a8fff",
  cyan: "#00ccff", white: "#ffffff", gray: "#6b8099",
  orange: "#ff8800", red: "#ff4444", green: "#00dd88",
};

function easeOut3(x: number): number { const c = Math.max(0, Math.min(1, x)); return 1 - (1 - c) ** 3; }
function itp(t: number, t0: number, t1: number, a: number, b: number): number {
  return a + (b - a) * easeOut3((t - t0) / (t1 - t0));
}

// ── Expanding arc radar waves ─────────────────────────────────────────
const RadarWaves = ({ cx, cy, a0, a1, maxR, t, opacity, color, dashed }: {
  cx: number; cy: number; a0: number; a1: number; maxR: number;
  t: number; opacity: number; color: string; dashed?: boolean;
}) => {
  if (opacity <= 0) return null;
  const period = 1.6, numWaves = 5;
  const span = ((a1 - a0) + 2 * Math.PI) % (2 * Math.PI);
  const largeArc = span > Math.PI ? 1 : 0;
  return (
    <>
      {Array.from({ length: numWaves }, (_, k) => {
        const phase = ((t + k * (period / numWaves)) % period) / period;
        const r = phase * maxR;
        if (r < 3) return null;
        const alpha = (1 - phase) * opacity;
        if (alpha <= 0) return null;
        const sx = cx + r * Math.cos(a0), sy = cy + r * Math.sin(a0);
        const ex = cx + r * Math.cos(a1), ey = cy + r * Math.sin(a1);
        const d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${largeArc} 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
        return (
          <path key={k} d={d} fill="none" stroke={color} strokeWidth={1.5}
            opacity={alpha} strokeDasharray={dashed ? "5,4" : undefined} />
        );
      })}
    </>
  );
};

// ── PCB board with dipole antennas ────────────────────────────────────
const PCBBoard = ({ bx, by, bw, bh, accent, nAnt, label, sublabel, opacity }: {
  bx: number; by: number; bw: number; bh: number; accent: string;
  nAnt: number; label?: string; sublabel?: string; opacity: number;
}) => {
  const spacing = bw / (nAnt + 1);
  return (
    <g opacity={opacity}>
      <rect x={bx} y={by} width={bw} height={bh} fill="#0c1c30" stroke={accent} strokeWidth={2} />
      {[1, 2, 3].map(i => (
        <line key={i} x1={bx + 8} y1={by + bh * (i / 4)} x2={bx + bw - 8} y2={by + bh * (i / 4)}
          stroke={accent + "2a"} strokeWidth={0.5} />
      ))}
      {Array.from({ length: nAnt }, (_, i) => {
        const ax = bx + spacing * (i + 1);
        return (
          <g key={i}>
            <line x1={ax} y1={by} x2={ax} y2={by - 20} stroke={accent} strokeWidth={1.5} />
            <line x1={ax - 7} y1={by - 20} x2={ax + 7} y2={by - 20} stroke={accent} strokeWidth={1.5} />
            <circle cx={ax} cy={by} r={2.5} fill={accent} />
          </g>
        );
      })}
      {label && <text x={bx + bw / 2} y={by - 33} textAnchor="middle" fill={accent} fontSize={9} fontFamily="monospace" fontWeight="bold">{label}</text>}
      {sublabel && <text x={bx + bw / 2} y={by - 22} textAnchor="middle" fill={C.gray} fontSize={7} fontFamily="monospace">{sublabel}</text>}
    </g>
  );
};

// ── HUD Table ─────────────────────────────────────────────────────────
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

// ── Target drone ──────────────────────────────────────────────────────
const TargetDrone = ({ tx, ty, t, opacity }: { tx: number; ty: number; t: number; opacity: number }) => {
  if (opacity <= 0) return null;
  const pulse = 0.5 + 0.5 * Math.sin(t * 4);
  return (
    <g opacity={opacity}>
      <rect x={tx - 14} y={ty - 7} width={28} height={14} fill="#1a2030" stroke={C.red} strokeWidth={1.5} />
      <text x={tx} y={ty + 3} textAnchor="middle" fill={C.red + "cc"} fontSize={6} fontFamily="monospace">TARGET</text>
      <circle cx={tx} cy={ty} r={20} fill="none" stroke={C.red + "77"} strokeWidth={1} strokeDasharray="3,3" />
      <circle cx={tx} cy={ty} r={26 + pulse * 4} fill="none" stroke={C.red + "44"} strokeWidth={1} strokeDasharray="3,3" />
    </g>
  );
};

// ── Scene 1: Traditional Dual-Antenna ────────────────────────────────
const SceneDualAntenna = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const TX = { bx: 42, by: 215, bw: 115, bh: 82 };
  const RX = { bx: 270, by: 215, bw: 115, bh: 82 };
  const txCX = TX.bx + TX.bw / 2; // 99
  const rxCX = RX.bx + RX.bw / 2; // 327
  const topY  = TX.by;             // 215

  const gapCenter = Math.round((TX.bx + TX.bw + RX.bx) / 2); // 214
  const barX = gapCenter - 8, barW = 16, barTop = 148, barBot = 312;
  const targetX = gapCenter, targetY = 82;
  const arrowY = 358, aL = 24, aR = 404;

  const titleOp   = itp(t, 0,    0.4, 0, 1);
  const houseOp   = itp(t, 0.15, 0.7, 0, 1);
  const brdOp     = itp(t, 0.1,  0.6, 0, 1);
  const cableOp   = itp(t, 0.3,  0.8, 0, 1);
  const barOp     = itp(t, 0.2,  0.7, 0, 1);
  const sizeOp    = itp(t, 0.5,  1.0, 0, 1);
  const tgtOp     = itp(t, 0.7,  1.2, 0, 1);
  const waveOp    = itp(t, 0.7,  1.2, 0, 1);
  const echoOp    = itp(t, 1.5,  2.0, 0, 1);
  const echoLblOp = itp(t, 1.8,  2.2, 0, 1);
  const tblOp     = itp(t, 1.6,  2.1, 0, 1);
  const warnOp    = itp(t, 2.3,  2.8, 0, 1);

  const hatchLines: React.ReactNode[] = [];
  for (let yy = barTop + 4; yy < barBot; yy += 12) {
    hatchLines.push(
      <line key={yy} x1={barX + 1} y1={yy} x2={barX + barW - 1} y2={yy + 10}
        stroke={C.orange + "55"} strokeWidth={1} />
    );
  }

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={640} height={420} viewBox="0 0 640 420" style={{ position: "absolute", inset: 0 }}>
        <text x={320} y={34} textAnchor="middle" fill={C.orange} fontSize={11}
          fontFamily="monospace" letterSpacing="1" opacity={titleOp}>
          TRADITIONAL DUAL-ANTENNA RADAR ARCHITECTURE
        </text>

        {/* Mechanical enclosure */}
        <g opacity={houseOp}>
          <rect x={24} y={142} width={380} height={170} fill="none"
            stroke={C.orange + "77"} strokeWidth={1.5} strokeDasharray="8,5" />
          <text x={30} y={155} fill={C.orange + "88"} fontSize={7} fontFamily="monospace">RADAR UNIT ENCLOSURE</text>
        </g>

        <PCBBoard {...TX} accent={C.orange} nAnt={5} label="TX ANTENNA" sublabel="BOARD #1" opacity={brdOp} />
        <PCBBoard {...RX} accent={C.cyan}   nAnt={5} label="RX ANTENNA" sublabel="BOARD #2" opacity={brdOp} />

        {/* RF cables */}
        <g opacity={cableOp}>
          {([-14, 0, 14] as number[]).map(dy => (
            <line key={dy}
              x1={TX.bx + TX.bw} y1={TX.by + TX.bh / 2 + dy}
              x2={RX.bx}         y2={RX.by + RX.bh / 2 + dy}
              stroke={dy === 0 ? C.gray : C.gray + "77"}
              strokeWidth={dy === 0 ? 5 : 3} strokeLinecap="round" />
          ))}
          <text x={(TX.bx + TX.bw + RX.bx) / 2} y={TX.by + TX.bh / 2 + 24}
            textAnchor="middle" fill={C.gray} fontSize={7} fontFamily="monospace">RF CABLES</text>
        </g>

        {/* Isolation barrier */}
        <g opacity={barOp}>
          <rect x={barX} y={barTop} width={barW} height={barBot - barTop} fill="#070d16" />
          {hatchLines}
          <line x1={barX}        y1={barTop} x2={barX}        y2={barBot} stroke={C.orange + "99"} strokeWidth={1.5} />
          <line x1={barX + barW} y1={barTop} x2={barX + barW} y2={barBot} stroke={C.orange + "99"} strokeWidth={1.5} />
          <text x={barX + barW / 2} y={(barTop + barBot) / 2 + 3}
            textAnchor="middle" fill={C.orange + "99"} fontSize={6} fontFamily="monospace"
            transform={`rotate(-90, ${barX + barW / 2}, ${(barTop + barBot) / 2})`}>
            ISOLATED
          </text>
        </g>

        {/* Size indicator */}
        <g opacity={sizeOp}>
          <line x1={aL} y1={arrowY} x2={aR} y2={arrowY} stroke={C.orange + "88"} strokeWidth={1} />
          <polyline points={`${aL + 8},${arrowY - 4} ${aL},${arrowY} ${aL + 8},${arrowY + 4}`}
            fill="none" stroke={C.orange + "88"} strokeWidth={1} />
          <polyline points={`${aR - 8},${arrowY - 4} ${aR},${arrowY} ${aR - 8},${arrowY + 4}`}
            fill="none" stroke={C.orange + "88"} strokeWidth={1} />
          <text x={(aL + aR) / 2} y={arrowY - 7} textAnchor="middle"
            fill={C.orange} fontSize={8} fontFamily="monospace" fontWeight="bold">LARGE FORM FACTOR</text>
        </g>

        <TargetDrone tx={targetX} ty={targetY} t={t} opacity={tgtOp} />

        {/* TX upward waves */}
        <RadarWaves cx={txCX} cy={topY} a0={-Math.PI * 0.85} a1={-Math.PI * 0.15}
          maxR={148} t={t} opacity={waveOp * 0.85} color={C.cyan} />

        {/* Echo from target — downward fan (dashed) */}
        <RadarWaves cx={targetX} cy={targetY} a0={Math.PI * 0.2} a1={Math.PI * 0.8}
          maxR={170} t={t + 0.8} opacity={echoOp * 0.5} color={C.cyan} dashed />

        <text x={rxCX} y={topY - 37} textAnchor="middle"
          fill={C.cyan + "88"} fontSize={7} fontFamily="monospace" opacity={echoLblOp}>
          ◀ ECHO RETURN
        </text>

        <HudTable x={440} y={60} w={188} rh={22}
          header={["TRADITIONAL DESIGN", "IMPACT"]}
          rows={[
            ["SEPARATE TX",    "MORE SPACE",  C.orange],
            ["SEPARATE RX",    "MORE WEIGHT", C.orange],
            ["EXTRA HARDWARE", "BULKY RADAR", C.red],
          ]}
          border={C.cyan} opacity={tblOp}
        />

        <text x={320} y={402} textAnchor="middle" fill={C.red}
          fontSize={9} fontFamily="monospace" opacity={warnOp}>
          ⚠  TWO-ANTENNA RADAR ARCHITECTURE ADDS SIZE AND WEIGHT
        </text>
      </svg>
    </AbsoluteFill>
  );
};

// ── Scene 2: Silencio Single-Board ────────────────────────────────────
const SceneSingleBoard = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const bx = 108, by = 210, bw = 215, bh = 78;
  const txW = 102, midX = bx + txW;
  const bCX = bx + bw / 2; // 215
  const targetX = bCX, targetY = 82;

  const nAnt = 8, spacing = bw / (nAnt + 1);
  const arrowY = 362;
  const px = bCX - 96, py = by + bh + 26;

  const titleOp = itp(t, 0,   0.4, 0, 1);
  const brdOp   = itp(t, 0,   0.5, 0, 1);
  const lblOp   = itp(t, 0.3, 0.8, 0, 1);
  const patOp   = itp(t, 0.8, 1.3, 0, 1);
  const waveOp  = itp(t, 1.0, 1.5, 0, 1);
  const tgtOp   = itp(t, 1.8, 2.3, 0, 1);
  const echoOp  = itp(t, 2.4, 2.8, 0, 1);
  const sizeOp  = itp(t, 2.6, 3.1, 0, 1);
  const tblOp   = itp(t, 2.0, 2.5, 0, 1);
  const confOp  = itp(t, 3.0, 3.5, 0, 1);

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={640} height={420} viewBox="0 0 640 420" style={{ position: "absolute", inset: 0 }}>
        <text x={320} y={34} textAnchor="middle" fill={C.cyan} fontSize={11}
          fontFamily="monospace" letterSpacing="1" opacity={titleOp}>
          SILENCIO: SINGLE-BOARD RF ARCHITECTURE
        </text>

        {/* PCB substrate + zones */}
        <g opacity={brdOp}>
          <rect x={bx} y={by} width={bw} height={bh} fill="#0a1a2e" stroke={C.blue} strokeWidth={2} />
          <rect x={bx}   y={by} width={txW}     height={bh} fill={C.blue + "1e"} />
          <rect x={midX} y={by} width={bw - txW} height={bh} fill={C.cyan + "16"} />
          <line x1={midX} y1={by + 4} x2={midX} y2={by + bh - 4}
            stroke={C.cyan + "66"} strokeWidth={1} strokeDasharray="3,3" />
          {[1, 2, 3].map(i => (
            <line key={i} x1={bx + 8} y1={by + bh * (i / 4)} x2={bx + bw - 8} y2={by + bh * (i / 4)}
              stroke={C.cyan + "22"} strokeWidth={0.5} />
          ))}
          <text x={bx + txW / 2}         y={by + bh / 2 + 4} textAnchor="middle" fill={C.blueLight} fontSize={8} fontFamily="monospace" fontWeight="bold">TX</text>
          <text x={midX + (bw - txW) / 2} y={by + bh / 2 + 4} textAnchor="middle" fill={C.cyan}      fontSize={8} fontFamily="monospace" fontWeight="bold">RX</text>
          {/* Antenna elements */}
          {Array.from({ length: nAnt }, (_, i) => {
            const ax = bx + spacing * (i + 1);
            const col = ax < midX ? C.blueLight : C.cyan;
            return (
              <g key={i}>
                <line x1={ax} y1={by} x2={ax} y2={by - 18} stroke={col} strokeWidth={1.5} />
                <line x1={ax - 6} y1={by - 18} x2={ax + 6} y2={by - 18} stroke={col} strokeWidth={1.5} />
                <circle cx={ax} cy={by} r={2.5} fill={col} />
              </g>
            );
          })}
        </g>

        {/* Board label */}
        <text x={bCX} y={by + bh + 16} textAnchor="middle" fill={C.cyan}
          fontSize={8} fontFamily="monospace" fontWeight="bold" opacity={lblOp}>
          SILENCIO SINGLE-BOARD RF ARCHITECTURE
        </text>

        {/* Patent badge */}
        <g opacity={patOp}>
          <rect x={px} y={py} width={192} height={18} fill="#091525" stroke={C.blueLight} strokeWidth={1} />
          <text x={bCX} y={py + 12} textAnchor="middle" fill={C.blueLight} fontSize={7} fontFamily="monospace">
            (P)  PATENTED TECHNOLOGY
          </text>
        </g>

        {/* Upward waves from board top center */}
        <RadarWaves cx={bCX} cy={by} a0={-Math.PI * 0.85} a1={-Math.PI * 0.15}
          maxR={148} t={t} opacity={waveOp * 0.9} color={C.cyan} />

        <TargetDrone tx={targetX} ty={targetY} t={t} opacity={tgtOp} />

        {/* Echo from target — downward (dashed) */}
        <RadarWaves cx={targetX} cy={targetY} a0={Math.PI * 0.2} a1={Math.PI * 0.8}
          maxR={165} t={t + 0.8} opacity={echoOp * 0.5} color={C.cyan} dashed />
        <text x={targetX + 52} y={targetY + 16} textAnchor="middle"
          fill={C.cyan + "88"} fontSize={7} fontFamily="monospace" opacity={echoOp}>
          ▼ ECHO RETURN
        </text>

        {/* Size comparison arrow */}
        <g opacity={sizeOp}>
          <line x1={bx} y1={arrowY} x2={bx + bw} y2={arrowY} stroke={C.green + "99"} strokeWidth={1} />
          <polyline points={`${bx + 8},${arrowY - 4} ${bx},${arrowY} ${bx + 8},${arrowY + 4}`}
            fill="none" stroke={C.green + "99"} strokeWidth={1} />
          <polyline points={`${bx + bw - 8},${arrowY - 4} ${bx + bw},${arrowY} ${bx + bw - 8},${arrowY + 4}`}
            fill="none" stroke={C.green + "99"} strokeWidth={1} />
          <text x={bx + bw / 2} y={arrowY - 7} textAnchor="middle"
            fill={C.green} fontSize={8} fontFamily="monospace" fontWeight="bold">~40% SMALLER FOOTPRINT</text>
        </g>

        <HudTable x={440} y={60} w={188} rh={22}
          header={["SILENCIO DESIGN", "RESULT"]}
          rows={[
            ["TX + RX ON ONE PCB", "~40% SMALLER", C.cyan],
            ["REDUCED HARDWARE",   "~20% LIGHTER", C.cyan],
            ["COMPACT RF DESIGN",  "READY",        C.green],
          ]}
          border={C.blue} opacity={tblOp}
        />

        <text x={320} y={402} textAnchor="middle" fill={C.green}
          fontSize={9} fontFamily="monospace" opacity={confOp}>
          {"✓  SINGLE PCB  •  LOWER SIZE  •  LOWER WEIGHT  •  DRONE READY"}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

// ── Root composition ──────────────────────────────────────────────────
export const SingleBoardRFComposition = () => {
  const { fps } = useVideoConfig();
  const sceneDur = fps * 5;
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Sequence from={0} durationInFrames={sceneDur}>
        <SceneDualAntenna />
      </Sequence>
      <Sequence from={sceneDur} durationInFrames={sceneDur}>
        <SceneSingleBoard />
      </Sequence>
    </AbsoluteFill>
  );
};
