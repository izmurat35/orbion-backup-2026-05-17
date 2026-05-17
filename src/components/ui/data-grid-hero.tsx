import { useEffect, useRef } from "react";

interface RadarHeroProps {
  color?: string;
  backgroundColor?: string;
  numBlips?: number;
  sweepSpeed?: number;
  children?: React.ReactNode;
  className?: string;
}

interface Blip {
  angle: number;
  dist: number;
  brightness: number;
  size: number;
}

const DataGridHero = ({
  color = "#0066cc",
  backgroundColor = "#0d1520",
  numBlips = 9,
  sweepSpeed = 40,
  children,
  className = "",
}: RadarHeroProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const stateRef = useRef({
    angle: 0,
    lastTime: 0,
    blips: [] as Blip[],
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(color);
    const cr = m ? parseInt(m[1], 16) : 0;
    const cg = m ? parseInt(m[2], 16) : 102;
    const cb = m ? parseInt(m[3], 16) : 204;

    stateRef.current.blips = Array.from({ length: numBlips }, () => ({
      angle: Math.random() * Math.PI * 2,
      dist: 0.20 + Math.random() * 0.65,
      brightness: 0,
      size: 2.5 + Math.random() * 3,
    }));

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);
    };
    resize();
    const ro = new ResizeObserver(() => { resize(); });
    ro.observe(container);

    const RINGS = 4;
    const TRAIL = (Math.PI * 2) * 0.22;
    const TRAIL_STEPS = 50;
    const SWEEP_RAD_PER_S = (sweepSpeed * Math.PI) / 180;

    const draw = (ts: number) => {
      const { blips } = stateRef.current;
      if (!stateRef.current.lastTime) stateRef.current.lastTime = ts;
      const dt = Math.min((ts - stateRef.current.lastTime) / 1000, 0.05);
      stateRef.current.lastTime = ts;

      const dpr = window.devicePixelRatio || 1;
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;
      const cx = W / 2;
      const cy = H / 2;
      const radius = Math.min(W, H) * 0.42;

      ctx.clearRect(0, 0, W, H);

      // Clip to circle
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Subtle radial fill inside circle
      const bgGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      bgGrad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, 0.07)`);
      bgGrad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0.01)`);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Concentric range rings
      for (let i = 1; i <= RINGS; i++) {
        const rr = (radius / RINGS) * i;
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${i === RINGS ? 0.25 : 0.12})`;
        ctx.lineWidth = i === RINGS ? 1.5 : 0.8;
        ctx.stroke();
      }

      // Crosshairs
      ctx.save();
      ctx.setLineDash([3, 5]);
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, 0.13)`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(cx - radius, cy); ctx.lineTo(cx + radius, cy);
      ctx.moveTo(cx, cy - radius); ctx.lineTo(cx, cy + radius);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Diagonal crosshairs
      ctx.save();
      ctx.setLineDash([2, 8]);
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, 0.07)`;
      ctx.lineWidth = 0.8;
      for (const ang of [Math.PI / 4, -Math.PI / 4]) {
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * radius, cy + Math.sin(ang) * radius);
        ctx.lineTo(cx - Math.cos(ang) * radius, cy - Math.sin(ang) * radius);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();

      // Sweep angle
      stateRef.current.angle = (stateRef.current.angle + SWEEP_RAD_PER_S * dt) % (Math.PI * 2);
      const sweepAngle = stateRef.current.angle;

      // Phosphor trail
      for (let s = 0; s < TRAIL_STEPS; s++) {
        const frac = s / TRAIL_STEPS;
        const startA = sweepAngle - TRAIL * (1 - frac);
        const endA = sweepAngle - TRAIL * (1 - (s + 1) / TRAIL_STEPS);
        const opacity = frac * frac * 0.28;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius, startA, endA);
        ctx.closePath();
        ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${opacity})`;
        ctx.fill();
      }

      // Sweep line
      ctx.save();
      ctx.shadowColor = `rgba(${cr}, ${cg}, ${cb}, 0.9)`;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(sweepAngle) * radius, cy + Math.sin(sweepAngle) * radius);
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, 1)`;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // Center dot
      ctx.save();
      ctx.shadowColor = `rgba(${cr}, ${cg}, ${cb}, 1)`;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, 0.95)`;
      ctx.fill();
      ctx.restore();

      // Blips
      blips.forEach((blip) => {
        const diff = ((sweepAngle - blip.angle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        if (diff < 0.12) blip.brightness = 1.0;

        if (blip.brightness > 0.02) {
          const bx = cx + Math.cos(blip.angle) * blip.dist * radius;
          const by = cy + Math.sin(blip.angle) * blip.dist * radius;

          const gGrad = ctx.createRadialGradient(bx, by, 0, bx, by, blip.size * 4);
          gGrad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${blip.brightness * 0.45})`);
          gGrad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
          ctx.beginPath();
          ctx.arc(bx, by, blip.size * 4, 0, Math.PI * 2);
          ctx.fillStyle = gGrad;
          ctx.fill();

          ctx.save();
          ctx.shadowColor = `rgba(${cr}, ${cg}, ${cb}, 1)`;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(bx, by, blip.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${blip.brightness * 0.95})`;
          ctx.fill();
          ctx.restore();

          blip.brightness = Math.max(0, blip.brightness - dt * 0.45);
        }
      });

      ctx.restore(); // end clip

      // Outer glow border
      ctx.save();
      ctx.shadowColor = `rgba(${cr}, ${cg}, ${cb}, 0.5)`;
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, 0.38)`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // Range labels
      ctx.font = `bold 9px Inter, sans-serif`;
      ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, 0.32)`;
      ctx.textAlign = "left";
      for (let i = 1; i <= RINGS; i++) {
        const labelR = (radius / RINGS) * i;
        ctx.fillText(`${i * 2}km`, cx + 4, cy - labelR + 9);
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
    };
  }, [color, numBlips, sweepSpeed]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: "relative", overflow: "hidden", backgroundColor }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
};

export default DataGridHero;
