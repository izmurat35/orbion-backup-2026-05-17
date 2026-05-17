import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';

const W = 640, H = 420;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

const BG     = '#0d1520';
const CYAN   = '#00d4ff';
const BLUE   = '#1e5a8a';
const ORANGE = '#ff8c00';
const RED    = '#ff3232';
const RED2   = '#ff5050';
const GREEN  = '#00ff88';
const WHITE  = '#ddeeff';
const YELLOW = '#ffcc00';

// ── Wave path string (step 2 for performance) ─────────────────────
function wavePts(ox: number, oy: number, prog: number, maxR: number, freq: number, amp: number, decay: number): string {
  if (prog <= 0) return '';
  const endX = ox + Math.min(prog, maxR);
  const parts: string[] = [];
  for (let px = ox; px <= endX; px += 2) {
    const d = px - ox;
    const a = amp * Math.exp(-decay * d / maxR);
    const py = oy + Math.sin(d * freq) * a;
    parts.push(px === ox ? `M${px.toFixed(1)} ${py.toFixed(1)}` : `L${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return parts.join(' ');
}

function arrowAt(ox: number, oy: number, prog: number, maxR: number, freq: number, amp: number, decay: number) {
  if (prog <= 0 || prog >= maxR) return null;
  const d = Math.min(prog, maxR);
  const a = amp * Math.exp(-decay * d / maxR);
  const tipY = oy + Math.sin(d * freq) * a;
  const dy = amp * freq * Math.cos(d * freq) * Math.exp(-decay * d / maxR);
  return { x: ox + d, y: tipY, deg: Math.atan2(dy, 1) * (180 / Math.PI) };
}

// ── Grid ─────────────────────────────────────────────────────────
const Grid: React.FC<{ color: string }> = ({ color }) => (
  <g>
    {Array.from({ length: Math.ceil(W / 40) }, (_, i) => (
      <line key={`v${i}`} x1={i*40} y1={0} x2={i*40} y2={H} stroke={color} strokeWidth={1} />
    ))}
    {Array.from({ length: Math.ceil(H / 40) }, (_, i) => (
      <line key={`h${i}`} x1={0} y1={i*40} x2={W} y2={i*40} stroke={color} strokeWidth={1} />
    ))}
  </g>
);

// ── HUD Table ─────────────────────────────────────────────────────
interface Row { label: string; value: string; vc: string; }
const HudTable: React.FC<{ x: number; y: number; w: number; header: string; rows: Row[]; border: string; alpha: number }> = ({ x, y, w, header, rows, border, alpha }) => {
  const rh = 28, hh = 34;
  const th = hh + rows.length * rh + 8;
  return (
    <g opacity={alpha}>
      <rect x={x} y={y} width={w} height={th} rx={5} fill="rgba(8,14,28,0.95)" stroke={border} strokeWidth={1.4} />
      <rect x={x+1.4} y={y+1.4} width={w-2.8} height={hh-2} fill="rgba(0,0,0,0.35)" />
      <text x={x+w/2} y={y+hh-8} textAnchor="middle" fill={WHITE} fontSize={10} fontFamily="Courier New" fontWeight="bold">{header}</text>
      <line x1={x+3} y1={y+hh} x2={x+w-3} y2={y+hh} stroke={border} strokeWidth={0.7} />
      {rows.map(({ label, value, vc }, i) => {
        const ry = y + hh + i * rh;
        return (
          <g key={i}>
            {i > 0 && <line x1={x+5} y1={ry} x2={x+w-5} y2={ry} stroke="rgba(255,255,255,0.09)" strokeWidth={0.5} />}
            <text x={x+9} y={ry+19} fill={WHITE} fontSize={9} fontFamily="Courier New">{label}</text>
            <text x={x+w-9} y={ry+19} textAnchor="end" fill={vc} fontSize={9} fontFamily="Courier New" fontWeight="bold">{value}</text>
          </g>
        );
      })}
    </g>
  );
};

// ── Radar Block ──────────────────────────────────────────────────
const RadarBlock: React.FC<{ x: number; y: number; w: number; h: number; l1: string; l2: string; color: string; f: number; alpha: number }> = ({ x, y, w, h, l1, l2, color, f, alpha }) => {
  const nc = 5;
  return (
    <g opacity={alpha}>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="#060e1a" stroke={color} strokeWidth={1.8} />
      <rect x={x+4} y={y+4} width={w-8} height={h-8} fill={`${color}18`} />
      {Array.from({ length: nc }, (_, i) => {
        const ax = x + 10 + i * (w - 20) / (nc - 1);
        const op = 0.55 + 0.45 * Math.sin(f * 0.09 + i * 0.5);
        return (
          <g key={i} opacity={op}>
            <line x1={ax} y1={y-2} x2={ax} y2={y-11} stroke={color} strokeWidth={1.8} />
            <circle cx={ax} cy={y-13} r={2.5} fill={color} />
          </g>
        );
      })}
      <text x={x+w/2} y={y-26} textAnchor="middle" fill={color} fontSize={9} fontFamily="Courier New" fontWeight="bold">{l1}</text>
      <text x={x+w/2} y={y+h+18} textAnchor="middle" fill={color} fontSize={9} fontFamily="Courier New" fontWeight="bold">{l2}</text>
    </g>
  );
};

// ── SCENE 1 ─────────────────────────────────────────────────────
const SceneHighFreq: React.FC = () => {
  const f = useCurrentFrame();
  const rX = 55, rY = 172, rW = 132, rH = 68;
  const oriX = rX + rW, oriY = rY + rH / 2;
  const nWaves = 5, wSpeed = 2.2;

  const blockA  = clamp(f / 14, 0, 1);
  const labA    = clamp((f - 38) / 14, 0, 1);
  const issuesA = clamp((f - 48) / 18, 0, 1);
  const tableA  = clamp((f - 22) / 20, 0, 1);
  const warnA   = clamp((f - 80) / 24, 0, 1);

  const waveData24 = Array.from({ length: nWaves }, (_, w) => {
    const delay = 16 + w * 26;
    if (f < delay) return null;
    const prog = (f - delay) * wSpeed;
    const enterA = clamp((f - delay) / 8, 0, 1);
    const alpha = clamp(1 - Math.max(0, prog - 70) / 110, 0, 0.88) * enterA;
    return { path: wavePts(oriX, oriY - 22, prog, 185, 0.36, 6, 3.2), alpha, arrow: arrowAt(oriX, oriY - 22, prog, 185, 0.36, 6, 3.2) };
  });

  const waveData77 = Array.from({ length: nWaves }, (_, w) => {
    const delay = 16 + w * 26;
    if (f < delay) return null;
    const prog = (f - delay) * wSpeed;
    const enterA = clamp((f - delay) / 8, 0, 1);
    const alpha = clamp(1 - Math.max(0, prog - 35) / 80, 0, 0.78) * enterA;
    return { path: wavePts(oriX, oriY + 22, prog, 115, 0.62, 5, 5.0), alpha, arrow: arrowAt(oriX, oriY + 22, prog, 115, 0.62, 5, 5.0) };
  });

  return (
    <svg width={W} height={H} style={{ position: 'absolute', top: 0, left: 0 }}>
      <Grid color="rgba(0,80,130,0.07)" />

      {/* 24 GHz waves */}
      {waveData24.map((d, i) => d && d.path && (
        <g key={i} opacity={d.alpha}>
          <path d={d.path} stroke={ORANGE} strokeWidth={2} fill="none" />
          {d.arrow && (
            <polygon
              points={`${d.arrow.x+7},${d.arrow.y} ${d.arrow.x-3},${d.arrow.y-4} ${d.arrow.x-3},${d.arrow.y+4}`}
              fill={ORANGE}
              transform={`rotate(${d.arrow.deg.toFixed(1)},${d.arrow.x},${d.arrow.y})`}
            />
          )}
        </g>
      ))}

      {/* 77 GHz waves */}
      {waveData77.map((d, i) => d && d.path && (
        <g key={i} opacity={d.alpha}>
          <path d={d.path} stroke={RED2} strokeWidth={2} fill="none" />
          {d.arrow && (
            <polygon
              points={`${d.arrow.x+7},${d.arrow.y} ${d.arrow.x-3},${d.arrow.y-4} ${d.arrow.x-3},${d.arrow.y+4}`}
              fill={RED2}
              transform={`rotate(${d.arrow.deg.toFixed(1)},${d.arrow.x},${d.arrow.y})`}
            />
          )}
        </g>
      ))}

      {/* Frequency labels */}
      <g opacity={labA}>
        <text x={oriX+18} y={oriY-44} fill={ORANGE} fontSize={12} fontFamily="Courier New" fontWeight="bold">24 GHz</text>
        <text x={oriX+18} y={oriY+56} fill={RED2}   fontSize={12} fontFamily="Courier New" fontWeight="bold">77 GHz</text>
      </g>

      {/* Scene title */}
      <g opacity={blockA}>
        <text x={190} y={22} textAnchor="middle" fill={ORANGE} fontSize={11} fontFamily="Courier New" fontWeight="bold" letterSpacing="2">LEGACY RADAR SYSTEM DISADVANTAGE</text>
        <line x1={10} y1={30} x2={375} y2={30} stroke={ORANGE} strokeWidth={0.5} opacity={0.4} />
      </g>

      {/* Signal issues bullet box — right section, below HUD table */}
      {(() => {
        const boxX = 398, boxY = 158, boxW = 232;
        const bItemH = 30, bHH = 34;
        const bItems: { label: string; dot: string }[] = [
          { label: 'HIGH PROPAGATION LOSS', dot: RED },
          { label: 'EASIER TO DETECT',      dot: YELLOW },
        ];
        const bTH = bHH + bItems.length * bItemH + 8;
        return (
          <g opacity={issuesA}>
            <rect x={boxX} y={boxY} width={boxW} height={bTH} rx={5} fill="rgba(8,14,28,0.95)" stroke={ORANGE} strokeWidth={1.4} />
            <rect x={boxX+1.4} y={boxY+1.4} width={boxW-2.8} height={bHH-2} fill="rgba(0,0,0,0.35)" />
            <text x={boxX+boxW/2} y={boxY+bHH-8} textAnchor="middle" fill={WHITE} fontSize={10} fontFamily="Courier New" fontWeight="bold">RADAR SIGNAL ISSUES</text>
            <line x1={boxX+3} y1={boxY+bHH} x2={boxX+boxW-3} y2={boxY+bHH} stroke={ORANGE} strokeWidth={0.7} />
            {bItems.map(({ label, dot }, i) => {
              const iy = boxY + bHH + i * bItemH;
              return (
                <g key={i}>
                  {i > 0 && <line x1={boxX+5} y1={iy} x2={boxX+boxW-5} y2={iy} stroke="rgba(255,255,255,0.09)" strokeWidth={0.5} />}
                  <circle cx={boxX+16} cy={iy+bItemH/2} r={3.5} fill={dot} />
                  <text x={boxX+28} y={iy+bItemH/2+4} fill={WHITE} fontSize={10} fontFamily="Courier New">{label}</text>
                </g>
              );
            })}
          </g>
        );
      })()}

      {/* Radar block on top of waves */}
      <RadarBlock x={rX} y={rY} w={rW} h={rH} l1="STANDARD HIGH-FREQUENCY" l2="RADAR" color={ORANGE} f={f} alpha={blockA} />

      {/* HUD table */}
      <HudTable x={398} y={14} w={232} header="FREQUENCY / IMPACT"
        rows={[
          { label: '24 GHz',    value: 'MORE LOSS',         vc: ORANGE },
          { label: '77 GHz',    value: 'SHORTER REACH',     vc: ORANGE },
          { label: 'HIGH FREQ', value: 'HIGHER POWER NEED', vc: RED    },
        ]}
        border={CYAN} alpha={tableA}
      />

      {/* Bottom warning bar */}
      <g opacity={warnA}>
        <rect x={0} y={H-48} width={W} height={48} fill="rgba(255,50,50,0.10)" />
        <line x1={0} y1={H-48} x2={W} y2={H-48} stroke="rgba(255,50,50,0.40)" strokeWidth={0.8} />
        <text x={W/2} y={H-22} textAnchor="middle" fill={RED} fontSize={9} fontFamily="Courier New" fontWeight="bold">
          {'⚠  HIGHER FREQUENCY SIGNALS LOSE ENERGY FASTER OVER DISTANCE'}
        </text>
      </g>
    </svg>
  );
};

// ── SCENE 2 ─────────────────────────────────────────────────────
const SceneCBand: React.FC = () => {
  const f = useCurrentFrame();
  const rX = 48, rY = 172, rW = 118, rH = 64;
  const oriX = rX + rW, oriY = rY + rH / 2;
  const nWaves = 5, wSpeed = 1.9, maxR = 360;

  const arcA   = clamp((f - 12) / 28, 0, 1);
  const blockA = clamp(f / 14, 0, 1);
  const labA   = clamp((f - 32) / 14, 0, 1);
  const lpiA   = clamp((f - 42) / 20, 0, 1);
  const battA  = clamp((f - 26) / 18, 0, 1);
  const tableA = clamp((f - 18) / 20, 0, 1);
  const confA  = clamp((f - 74) / 24, 0, 1);

  // Detection arc geometry
  const a1 = -Math.PI * 0.38, a2 = Math.PI * 0.38;
  const sx = oriX + 320 * Math.cos(a1), sy = oriY + 320 * Math.sin(a1);
  const ex = oriX + 320 * Math.cos(a2), ey = oriY + 320 * Math.sin(a2);
  const ds = oriX + 308 * Math.cos(-Math.PI*0.36), dsy = oriY + 308 * Math.sin(-Math.PI*0.36);
  const de = oriX + 308 * Math.cos(Math.PI*0.36),  dey = oriY + 308 * Math.sin(Math.PI*0.36);
  const fanPath = `M${oriX},${oriY} L${sx.toFixed(1)},${sy.toFixed(1)} A320,320 0 0,1 ${ex.toFixed(1)},${ey.toFixed(1)} Z`;
  const dashArc = `M${ds.toFixed(1)},${dsy.toFixed(1)} A308,308 0 0,1 ${de.toFixed(1)},${dey.toFixed(1)}`;

  // Adaptive wave paths
  const waveData = Array.from({ length: nWaves }, (_, w) => {
    const delay = 10 + w * 24;
    if (f < delay) return null;
    const prog = (f - delay) * wSpeed;
    const enterA = clamp((f - delay) / 8, 0, 1);
    const alpha = clamp(1 - Math.max(0, prog - 225) / 115, 0, 0.9) * enterA;
    const phOff = w * 0.28;
    const endX = oriX + Math.min(prog, maxR);
    const parts: string[] = [];
    for (let px = oriX; px <= endX; px += 2) {
      const d = px - oriX, normD = d / maxR;
      const a = 6.5 * Math.exp(-1.1 * normD);
      const fr = 0.085 + normD * 0.055 + phOff * 0.018;
      const py = oriY + Math.sin(d * fr + phOff) * a;
      parts.push(px === oriX ? `M${px.toFixed(1)} ${py.toFixed(1)}` : `L${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    let tipX = null as number | null, tipY = null as number | null;
    if (prog < maxR) {
      const d = endX - oriX, normD = d / maxR;
      const a = 6.5 * Math.exp(-1.1 * normD);
      const fr = 0.085 + normD * 0.055 + phOff * 0.018;
      tipX = endX; tipY = oriY + Math.sin(d * fr + phOff) * a;
    }
    return { path: parts.join(' '), alpha, tipX, tipY };
  });

  // Battery
  const bx = rX + 2, by = rY + rH + 18;

  // Defence adaptability box — right side below HUD table
  const boxX = 388, boxY = 180, boxW = 242;
  const bItemH = 32, bHH = 42;
  const bItems = ['ULTRA-WIDEBAND', 'FREQUENCY HOPPING', 'CODED WAVEFORM'];
  const bTH = bHH + bItems.length * bItemH + 8;

  return (
    <svg width={W} height={H} style={{ position: 'absolute', top: 0, left: 0 }}>
      <defs>
        <radialGradient id="fanGlow2" cx={`${oriX}`} cy={`${oriY}`} r="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={CYAN} stopOpacity={0.28} />
          <stop offset="100%" stopColor={CYAN} stopOpacity={0} />
        </radialGradient>
      </defs>

      <Grid color="rgba(0,140,200,0.05)" />

      {/* Scene title */}
      <g opacity={blockA}>
        <text x={190} y={22} textAnchor="middle" fill={CYAN} fontSize={11} fontFamily="Courier New" fontWeight="bold" letterSpacing="2">SILENCIO RADAR SYSTEM ADVANTAGE</text>
        <line x1={10} y1={30} x2={375} y2={30} stroke={CYAN} strokeWidth={0.5} opacity={0.4} />
      </g>

      {/* Detection arc glow */}
      <path d={fanPath} fill="url(#fanGlow2)" opacity={arcA * 0.16} />
      <path d={dashArc} fill="none" stroke={CYAN} strokeWidth={1} strokeDasharray="5,8" opacity={arcA * 0.30} />

      {/* Cyan adaptive waves */}
      {waveData.map((d, i) => d && d.path && (
        <g key={i} opacity={d.alpha}>
          <path d={d.path} stroke={CYAN} strokeWidth={2.0} fill="none" />
          {d.tipX != null && d.tipY != null && (
            <polygon
              points={`${d.tipX+6},${d.tipY} ${d.tipX-2},${d.tipY-4} ${d.tipX-2},${d.tipY+4}`}
              fill={CYAN}
            />
          )}
        </g>
      ))}

      {/* 5.6 GHz label */}
      <text x={oriX+20} y={oriY-28} fill={CYAN} fontSize={12} fontFamily="Courier New" fontWeight="bold" opacity={labA}>5.6 GHz</text>

      {/* Radar block on top */}
      <RadarBlock x={rX} y={rY} w={rW} h={rH} l1="SILENCIO C-BAND" l2="RADAR" color={CYAN} f={f} alpha={blockA} />

      {/* Battery icon */}
      <g opacity={battA}>
        <rect x={bx} y={by} width={30} height={14} rx={2} fill="none" stroke={GREEN} strokeWidth={1.8} />
        <rect x={bx+30} y={by+5} width={4} height={5} fill={GREEN} />
        {[0,1,2].map(i => <rect key={i} x={bx+3+i*9} y={by+3} width={6} height={8} fill={GREEN} />)}
        <text x={bx+38} y={by+10} fill={GREEN} fontSize={9} fontFamily="Courier New">LOW POWER</text>
      </g>

      {/* HUD table */}
      <HudTable x={388} y={14} w={242} header="SILENCIO C-BAND / RESULT"
        rows={[
          { label: '5–6 GHz',        value: 'LOWER PROP. LOSS', vc: CYAN },
          { label: 'LOWER LOSS',      value: 'LESS TX POWER',    vc: CYAN },
          { label: 'ADAPT. WAVEFORM', value: 'LPI CAPABILITY',   vc: CYAN },
          { label: 'EFF. SIGNAL',     value: 'LONGER RANGE',     vc: CYAN },
        ]}
        border={BLUE} alpha={tableA}
      />

      {/* Defence adaptability bullet box */}
      <g opacity={lpiA}>
        <rect x={boxX} y={boxY} width={boxW} height={bTH} rx={5} fill="rgba(8,14,28,0.95)" stroke={CYAN} strokeWidth={1.4} />
        <rect x={boxX+1.4} y={boxY+1.4} width={boxW-2.8} height={bHH-2} fill="rgba(0,0,0,0.35)" />
        <text x={boxX+boxW/2} y={boxY+20} textAnchor="middle" fill={WHITE} fontSize={10} fontFamily="Courier New" fontWeight="bold">SILENCIO</text>
        <text x={boxX+boxW/2} y={boxY+36} textAnchor="middle" fill={WHITE} fontSize={10} fontFamily="Courier New" fontWeight="bold">DEFENCE ADAPTABILITY</text>
        <line x1={boxX+3} y1={boxY+bHH} x2={boxX+boxW-3} y2={boxY+bHH} stroke={CYAN} strokeWidth={0.7} />
        {bItems.map((item, i) => {
          const iy = boxY + bHH + i * bItemH;
          const pulse = 0.6 + 0.4 * Math.sin(f * 0.1 + i * 1.8);
          return (
            <g key={i}>
              {i > 0 && <line x1={boxX+5} y1={iy} x2={boxX+boxW-5} y2={iy} stroke="rgba(255,255,255,0.09)" strokeWidth={0.5} />}
              <circle cx={boxX+16} cy={iy+bItemH/2} r={3.5} fill={CYAN} opacity={pulse} />
              <text x={boxX+28} y={iy+bItemH/2+4} fill={WHITE} fontSize={11} fontFamily="Courier New">{item}</text>
            </g>
          );
        })}
      </g>

      {/* Bottom confirmation bar */}
      <g opacity={confA}>
        <rect x={0} y={H-48} width={W} height={48} fill="rgba(0,255,136,0.07)" />
        <line x1={0} y1={H-48} x2={W} y2={H-48} stroke="rgba(0,255,136,0.35)" strokeWidth={0.8} />
        <text x={W/2} y={H-22} textAnchor="middle" fill={GREEN} fontSize={9} fontFamily="Courier New" fontWeight="bold">
          {'✓  C-BAND EFFICIENCY  •  LOWER POWER  •  EXTENDED RANGE  •  LPI SUPPORT'}
        </text>
      </g>
    </svg>
  );
};

// ── Root composition ─────────────────────────────────────────────
export const CBandComposition: React.FC = () => {
  const { fps } = useVideoConfig();
  const sceneDur = fps * 5;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <Sequence from={0} durationInFrames={sceneDur}><SceneHighFreq /></Sequence>
      <Sequence from={sceneDur} durationInFrames={sceneDur}><SceneCBand /></Sequence>
    </AbsoluteFill>
  );
};
