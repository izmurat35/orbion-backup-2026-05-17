import { useEffect, useRef } from "react";

const BLUE = '#1776BF';
const YELLOW = '#F7B500';

const targetsData = [
  { a: 38, r: 0.58, id: 'TGT-01', color: YELLOW, spd: '18.2 m/s' },
  { a: 145, r: 0.43, id: 'TGT-02', color: YELLOW, spd: '7.4 m/s' },
  { a: 248, r: 0.53, id: 'TGT-03', color: BLUE, spd: '24.1 m/s' },
  { a: 312, r: 0.33, id: 'TGT-04', color: YELLOW, spd: '11.8 m/s' },
  { a: 72, r: 0.75, id: 'TGT-05', color: BLUE, spd: '5.3 m/s' },
];

const RadarAnimation = () => {
  const mapCanvasRef = useRef<HTMLCanvasElement>(null);
  const radarCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mapCv = mapCanvasRef.current;
    const radCv = radarCanvasRef.current;
    if (!mapCv || !radCv) return;
    const mapCtx = mapCv.getContext('2d');
    const ctx = radCv.getContext('2d');
    if (!mapCtx || !ctx) return;

    let animId: number;
    let sweep = 0;
    const SPEED = (2 * Math.PI) / (4 * 60);

    const targets = targetsData.map(t => ({
      ...t,
      rad: t.a * Math.PI / 180,
      hit: 0,
    }));

    function setCanvasSize() {
      const dpr = window.devicePixelRatio;
      [mapCv!, radCv!].forEach(cv => {
        cv.width = cv.offsetWidth * dpr;
        cv.height = cv.offsetHeight * dpr;
      });
      mapCtx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    setCanvasSize();

    function handleResize() {
      setCanvasSize();
      drawMap();
    }
    window.addEventListener('resize', handleResize);

    // Load map image from the embedded HTML file
    const mapImg = new Image();
    let mapLoaded = false;

    function drawMap() {
      if (!mapLoaded || !mapImg.complete || !mapImg.naturalWidth) return;
      const W = mapCv!.offsetWidth, H = mapCv!.offsetHeight;
      const ox = W * 0.5, oy = H * 0.5;
      const R = Math.min(W, H) * 0.42;

      mapCtx!.clearRect(0, 0, mapCv!.width, mapCv!.height);

      // clip circle
      mapCtx!.save();
      mapCtx!.beginPath();
      mapCtx!.arc(ox, oy, R, 0, Math.PI * 2);
      mapCtx!.clip();

      // draw image centred & cover-scaled inside circle
      const iw = mapImg.naturalWidth;
      const ih = mapImg.naturalHeight;
      const sc = Math.max((R * 2) / iw, (R * 2) / ih);
      const dw = iw * sc, dh = ih * sc;
      mapCtx!.drawImage(mapImg, ox - dw / 2, oy - dh / 2, dw, dh);
      mapCtx!.restore();

      // vignette: darken edges inside circle
      const vig = mapCtx!.createRadialGradient(ox, oy, R * 0.2, ox, oy, R);
      vig.addColorStop(0, 'rgba(8,10,13,0)');
      vig.addColorStop(0.55, 'rgba(8,10,13,.2)');
      vig.addColorStop(1, 'rgba(8,10,13,.85)');
      mapCtx!.beginPath();
      mapCtx!.arc(ox, oy, R, 0, Math.PI * 2);
      mapCtx!.fillStyle = vig;
      mapCtx!.fill();
    }

    // Fetch the HTML file and extract the base64 map image
    fetch('/radar-map-data.html')
      .then(r => r.text())
      .then(html => {
        const match = html.match(/const MAP_B64\s*=\s*'([^']+)'/);
        if (match && match[1]) {
          mapImg.onload = () => {
            mapLoaded = true;
            drawMap();
          };
          mapImg.src = match[1];
        }
      })
      .catch(() => console.warn('Map image not available'));


    function draw() {
      const W = radCv!.offsetWidth, H = radCv!.offsetHeight;
      const ox = W * 0.5, oy = H * 0.5;
      const R = Math.min(W, H) * 0.42;

      ctx!.clearRect(0, 0, radCv!.width, radCv!.height);

      // clip sweep trail inside circle
      ctx!.save();
      ctx!.beginPath();
      ctx!.arc(ox, oy, R, 0, Math.PI * 2);
      ctx!.clip();

      // sweep trail
      const TAIL = Math.PI * 0.45;
      for (let i = 0; i < 90; i++) {
        const frac = i / 90;
        const angle = sweep - TAIL * frac;
        ctx!.beginPath();
        ctx!.moveTo(ox, oy);
        ctx!.arc(ox, oy, R, angle - TAIL / 90, angle, false);
        ctx!.closePath();
        ctx!.fillStyle = BLUE;
        ctx!.globalAlpha = frac * 0.28;
        ctx!.fill();
      }
      ctx!.restore();

      // rings with glow
      [
        { f: 0.25, lw: 1.5, a: 0.55, g: 8 },
        { f: 0.50, lw: 1.8, a: 0.65, g: 10 },
        { f: 0.75, lw: 2.0, a: 0.75, g: 12 },
      ].forEach(({ f, lw, a, g }) => {
        ctx!.beginPath();
        ctx!.arc(ox, oy, R * f, 0, Math.PI * 2);
        ctx!.strokeStyle = BLUE;
        ctx!.globalAlpha = a;
        ctx!.lineWidth = lw;
        ctx!.shadowColor = BLUE;
        ctx!.shadowBlur = g;
        ctx!.stroke();
        ctx!.shadowBlur = 0;
      });

      // outer ring
      ctx!.beginPath();
      ctx!.arc(ox, oy, R, 0, Math.PI * 2);
      ctx!.strokeStyle = BLUE;
      ctx!.globalAlpha = 0.95;
      ctx!.lineWidth = 3;
      ctx!.shadowColor = BLUE;
      ctx!.shadowBlur = 22;
      ctx!.stroke();
      ctx!.shadowBlur = 0;

      // crosshairs
      [
        [ox - R, oy, ox + R, oy],
        [ox, oy - R, ox, oy + R],
        [ox - R * 0.707, oy - R * 0.707, ox + R * 0.707, oy + R * 0.707],
        [ox + R * 0.707, oy - R * 0.707, ox - R * 0.707, oy + R * 0.707],
      ].forEach(([x1, y1, x2, y2]) => {
        ctx!.beginPath();
        ctx!.moveTo(x1, y1);
        ctx!.lineTo(x2, y2);
        ctx!.strokeStyle = BLUE;
        ctx!.globalAlpha = 0.18;
        ctx!.lineWidth = 0.7;
        ctx!.stroke();
      });

      // tick marks
      for (let deg = 0; deg < 360; deg += 10) {
        const a = deg * Math.PI / 180;
        const big = deg % 30 === 0;
        const len = big ? 11 : 5;
        ctx!.beginPath();
        ctx!.moveTo(ox + Math.cos(a) * R, oy + Math.sin(a) * R);
        ctx!.lineTo(ox + Math.cos(a) * (R - len), oy + Math.sin(a) * (R - len));
        ctx!.strokeStyle = BLUE;
        ctx!.globalAlpha = big ? 0.75 : 0.35;
        ctx!.lineWidth = big ? 1.5 : 0.8;
        ctx!.stroke();
      }

      // range labels
      const fs = Math.max(11, R * 0.047);
      ctx!.font = `700 ${fs}px Rajdhani, monospace`;
      ctx!.textAlign = 'left';
      [['2.0km', 1], ['1.5km', 0.75], ['1.0km', 0.5], ['500m', 0.25]].forEach(([lbl, f]) => {
        ctx!.globalAlpha = 0.80;
        ctx!.fillStyle = BLUE;
        ctx!.shadowColor = BLUE;
        ctx!.shadowBlur = 5;
        ctx!.fillText(lbl as string, ox + 7, oy - R * (f as number) + fs * 0.4);
        ctx!.shadowBlur = 0;
      });

      // sweep arm
      const ax = ox + Math.cos(sweep) * R;
      const ay = oy + Math.sin(sweep) * R;
      const ag = ctx!.createLinearGradient(ox, oy, ax, ay);
      ag.addColorStop(0, 'rgba(23,118,191,0)');
      ag.addColorStop(0.2, 'rgba(23,118,191,.4)');
      ag.addColorStop(1, 'rgba(23,118,191,1)');
      ctx!.beginPath();
      ctx!.moveTo(ox, oy);
      ctx!.lineTo(ax, ay);
      ctx!.strokeStyle = ag;
      ctx!.globalAlpha = 1;
      ctx!.lineWidth = 2.5;
      ctx!.shadowColor = BLUE;
      ctx!.shadowBlur = 18;
      ctx!.stroke();
      ctx!.shadowBlur = 0;

      // targets
      targets.forEach(t => {
        const ns = ((sweep % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const nt = ((t.rad % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const diff = Math.abs(ns - nt);
        if (diff < SPEED * 4 || diff > Math.PI * 2 - SPEED * 4) t.hit = 1.0;
        if (t.hit > 0) t.hit -= 0.006;

        const tx = ox + Math.cos(t.rad) * R * t.r;
        const ty = oy + Math.sin(t.rad) * R * t.r;
        const pulse = Math.max(0, t.hit);
        const baseR = 5;
        const hitR = baseR + pulse * 16;
        const alpha = 0.30 + pulse * 0.70;

        if (pulse > 0) {
          [36, 22].forEach((maxR, i) => {
            ctx!.beginPath();
            ctx!.arc(tx, ty, baseR + (1 - pulse) * maxR, 0, Math.PI * 2);
            ctx!.strokeStyle = t.color;
            ctx!.globalAlpha = pulse * (i === 0 ? 0.55 : 0.30);
            ctx!.lineWidth = i === 0 ? 1.5 : 1;
            ctx!.stroke();
          });
        }
        ctx!.beginPath();
        ctx!.arc(tx, ty, hitR, 0, Math.PI * 2);
        ctx!.fillStyle = t.color;
        ctx!.globalAlpha = alpha;
        ctx!.shadowColor = t.color;
        ctx!.shadowBlur = 12 + pulse * 28;
        ctx!.fill();
        ctx!.shadowBlur = 0;

        ctx!.beginPath();
        ctx!.arc(tx, ty, hitR * 2.5, 0, Math.PI * 2);
        ctx!.strokeStyle = t.color;
        ctx!.globalAlpha = alpha * 0.35;
        ctx!.lineWidth = 1;
        ctx!.stroke();

        ctx!.globalAlpha = Math.max(0.42, pulse);
        ctx!.fillStyle = t.color;
        ctx!.shadowColor = t.color;
        ctx!.shadowBlur = pulse * 8;
        ctx!.font = `700 ${Math.max(10, R * 0.044)}px Rajdhani, monospace`;
        ctx!.textAlign = 'left';
        ctx!.fillText(t.id, tx + hitR + 8, ty + 4);
        ctx!.fillStyle = '#aab4c0';
        ctx!.globalAlpha = Math.max(0.3, pulse * 0.9);
        ctx!.font = `400 ${Math.max(9, R * 0.034)}px Rajdhani, monospace`;
        ctx!.shadowBlur = 0;
        ctx!.fillText(t.spd, tx + hitR + 8, ty + 17);
      });

      // cardinals
      const cfs = Math.max(12, R * 0.053);
      ctx!.font = `700 ${cfs}px Rajdhani, monospace`;
      ctx!.textAlign = 'center';
      [['N', 0, -1], ['S', 0, 1], ['E', 1, 0], ['W', -1, 0]].forEach(([l, dx, dy]) => {
        ctx!.globalAlpha = 0.75;
        ctx!.fillStyle = BLUE;
        ctx!.shadowColor = BLUE;
        ctx!.shadowBlur = 7;
        ctx!.fillText(l as string, ox + (dx as number) * (R + 28), oy + (dy as number) * (R + 28) + cfs * 0.36);
        ctx!.shadowBlur = 0;
      });

      // center dot
      ctx!.beginPath();
      ctx!.arc(ox, oy, 5, 0, Math.PI * 2);
      ctx!.fillStyle = BLUE;
      ctx!.globalAlpha = 1;
      ctx!.shadowColor = BLUE;
      ctx!.shadowBlur = 16;
      ctx!.fill();
      ctx!.beginPath();
      ctx!.arc(ox, oy, 12, 0, Math.PI * 2);
      ctx!.strokeStyle = BLUE;
      ctx!.globalAlpha = 0.45;
      ctx!.lineWidth = 1.2;
      ctx!.shadowBlur = 0;
      ctx!.stroke();

      sweep += SPEED;
      if (sweep > Math.PI * 2) sweep -= Math.PI * 2;
      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={mapCanvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 1 }}
      />
      <canvas
        ref={radarCanvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 2 }}
      />
    </div>
  );
};

export default RadarAnimation;
