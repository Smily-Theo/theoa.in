"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ParticlePortraitProps {
  hasPortrait: boolean;
}

interface Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export function ParticlePortrait({ hasPortrait }: ParticlePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const showActualPortrait = hasPortrait && !imageError;

  useEffect(() => {
    if (!showActualPortrait || isMobile || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let particles: Particle[] = [];
    let isDisposed = false;
    const mouse = { x: -9999, y: -9999, active: false };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 440;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = portfolio.personal.photo;

    img.onload = () => {
      if (isDisposed) return;

      const offscreen = document.createElement("canvas");
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      offscreen.width = width;
      offscreen.height = height;

      // Cover crop calculation
      const imgRatio = img.width / img.height;
      const boxRatio = width / height;
      let drawW = width;
      let drawH = height;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > boxRatio) {
        drawW = height * imgRatio;
        offsetX = (width - drawW) / 2;
      } else {
        drawH = width / imgRatio;
        offsetY = (height - drawH) / 2;
      }

      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const imageData = offCtx.getImageData(0, 0, width, height).data;

      const step = 7; // Limits particle count for smooth 60fps
      const sampled: Particle[] = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const r = imageData[idx];
          const g = imageData[idx + 1];
          const b = imageData[idx + 2];
          const a = imageData[idx + 3];

          if (a < 40) continue;

          const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
          if (brightness < 0.08) continue;

          // Muted editorial monochrome + subtle accent tint
          const tone = Math.round(180 + brightness * 65);
          const color =
            brightness > 0.72
              ? `rgba(243, 243, 240, ${(0.45 + brightness * 0.45).toFixed(2)})`
              : `rgba(${tone}, ${Math.min(255, tone + 6)}, ${tone}, ${(0.25 + brightness * 0.45).toFixed(2)})`;

          sampled.push({
            x: Math.random() * width,
            y: Math.random() * height,
            targetX: x,
            targetY: y,
            vx: 0,
            vy: 0,
            size: brightness > 0.65 ? 1.8 : 1.3,
            alpha: 0.35 + brightness * 0.65,
            color,
          });
        }
      }

      // Cap total particles at 1600 for consistent performance
      particles = sampled.slice(0, 1600);

      const render = () => {
        if (isDisposed) return;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distSq = dx * dx + dy * dy;
            const radius = 72;
            if (distSq < radius * radius && distSq > 0.1) {
              const dist = Math.sqrt(distSq);
              const force = (radius - dist) / radius;
              p.vx += (dx / dist) * force * 2.4;
              p.vy += (dy / dist) * force * 2.4;
            }
          }

          // Smooth spring back to target position
          p.vx += (p.targetX - p.x) * 0.065;
          p.vy += (p.targetY - p.y) * 0.065;
          p.vx *= 0.82;
          p.vy *= 0.82;

          p.x += p.vx;
          p.y += p.vy;

          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }

        animationFrameId = requestAnimationFrame(render);
      };

      animationFrameId = requestAnimationFrame(render);
    };

    img.onerror = () => {
      if (!isDisposed) {
        setImageError(true);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [showActualPortrait, isMobile, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="group relative aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-sm border border-border bg-surface"
    >
      {/* Architectural corner ticks */}
      <span className="pointer-events-none absolute top-3 left-3 z-20 h-2.5 w-2.5 border-t border-l border-accent/50" />
      <span className="pointer-events-none absolute top-3 right-3 z-20 h-2.5 w-2.5 border-t border-r border-accent/50" />
      <span className="pointer-events-none absolute bottom-3 left-3 z-20 h-2.5 w-2.5 border-b border-l border-accent/50" />
      <span className="pointer-events-none absolute bottom-3 right-3 z-20 h-2.5 w-2.5 border-b border-r border-accent/50" />

      {showActualPortrait ? (
        <>
          {/* Crisp Next.js Image (always rendered underneath, grayscale by default, subtle color reveal on hover) */}
          <Image
            src={portfolio.personal.photo}
            alt={`${portfolio.personal.name} — ${portfolio.personal.role}`}
            fill
            priority
            sizes="(max-width: 768px) 90vw, 380px"
            onError={() => setImageError(true)}
            className="object-cover object-top grayscale contrast-110 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:contrast-100"
          />

          {/* Desktop interactive particle convergence layer */}
          {!isMobile && !prefersReducedMotion ? (
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 opacity-85 transition-opacity duration-500 group-hover:opacity-20"
            />
          ) : null}

          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
        </>
      ) : (
        /* Tasteful fallback when public/theo.jpg is not yet added */
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-surface bg-tech-grid p-8 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-sm border border-accent/30 bg-background/80">
            <span className="font-display text-4xl font-bold tracking-tight text-text-primary">
              TA
            </span>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary">
            {portfolio.personal.name}
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-wider text-text-secondary/70">
            {portfolio.personal.location}
          </p>
        </div>
      )}

      {/* Subtle caption bar */}
      <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
        <span>{portfolio.personal.shortName}</span>
        <span className="text-accent">DGL / IN</span>
      </div>
    </div>
  );
}
