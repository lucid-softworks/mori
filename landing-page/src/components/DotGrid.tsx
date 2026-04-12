import { useRef, useEffect, useCallback } from "react";

const COLS = 52;
const TOTAL_WEEKS = 80 * 52;
const LIVED_COLOR = "rgba(255, 255, 255, 0.8)";
const REMAINING_COLOR = "rgba(255, 255, 255, 0.08)";

interface DotGridProps {
  weeksLived: number;
}

export default function DotGrid({ weeksLived }: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animatedWeeks = useRef(0);
  const targetWeeks = useRef(weeksLived);
  const rafId = useRef(0);

  const draw = useCallback((canvas: HTMLCanvasElement, weeks: number) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const containerWidth = canvas.parentElement?.clientWidth || canvas.width;
    const dotSize = Math.floor(containerWidth / COLS);
    const rows = Math.ceil(TOTAL_WEEKS / COLS);
    const width = COLS * dotSize;
    const height = rows * dotSize;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);
    const radius = (dotSize - 1) / 2;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < COLS; col++) {
        const week = row * COLS + col;
        if (week >= TOTAL_WEEKS) break;
        const cx = col * dotSize + radius + 0.5;
        const cy = row * dotSize + radius + 0.5;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fillStyle = week < weeks ? LIVED_COLOR : REMAINING_COLOR;
        ctx.fill();
      }
    }
  }, []);

  useEffect(() => {
    targetWeeks.current = weeksLived;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const animate = () => {
      const diff = targetWeeks.current - animatedWeeks.current;
      if (Math.abs(diff) < 1) {
        animatedWeeks.current = targetWeeks.current;
        draw(canvas, animatedWeeks.current);
        return;
      }
      animatedWeeks.current += diff * 0.08;
      draw(canvas, Math.round(animatedWeeks.current));
      rafId.current = requestAnimationFrame(animate);
    };

    cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId.current);
  }, [weeksLived, draw]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => {
      draw(canvas, animatedWeeks.current);
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [draw]);

  return (
    <div ref={containerRef} className="w-full max-w-[600px]">
      <canvas ref={canvasRef} className="w-full" />
    </div>
  );
}
