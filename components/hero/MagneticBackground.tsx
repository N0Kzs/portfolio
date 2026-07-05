"use client";

import { useEffect, useRef } from "react";

/* ============================================================
   MagneticBackground (Woven Fabric / Black Hole)
   Canvas-based particle dot grid that connects with thin lines.
   When the cursor moves, it exerts a massive repulsion force,
   tearing open the fabric like a black hole.
   Respects prefers-reduced-motion: freezes the grid entirely.
   Uses ResizeObserver so it redraws correctly on window resize.
   ============================================================ */

interface Particle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  neighbors: Particle[];
}

// Grid and Particle settings
const GRID_SPACING = 45;
const DOT_RADIUS = 1.5;

// Physics settings (Black Hole style)
const REPULSION_RADIUS = 300;     // Massive area of effect
const REPULSION_STRENGTH = 12000; // Explosive push
const SPRING = 0.025;             // Loose return spring
const DAMPING = 0.82;             // Glide friction

function buildGrid(width: number, height: number): Particle[] {
  const particles: Particle[] = [];
  const cols = Math.floor(width / GRID_SPACING) + 1;
  const rows = Math.floor(height / GRID_SPACING) + 1;
  const offsetX = (width - cols * GRID_SPACING) / 2;
  const offsetY = (height - rows * GRID_SPACING) / 2;

  // 2D array to easily assign neighbors
  const grid: Particle[][] = [];

  for (let r = 0; r <= rows; r++) {
    const row: Particle[] = [];
    for (let c = 0; c <= cols; c++) {
      const ox = offsetX + c * GRID_SPACING;
      const oy = offsetY + r * GRID_SPACING;
      const p: Particle = { ox, oy, x: ox, y: oy, vx: 0, vy: 0, radius: DOT_RADIUS, neighbors: [] };
      row.push(p);
      particles.push(p);
    }
    grid.push(row);
  }

  // Connect particles to form the weave/fabric
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const p = grid[r][c];
      if (c < cols) p.neighbors.push(grid[r][c + 1]);               // Right
      if (r < rows) p.neighbors.push(grid[r + 1][c]);               // Down
      if (c < cols && r < rows) p.neighbors.push(grid[r + 1][c + 1]); // Diagonal Down-Right
    }
  }

  return particles;
}

interface MagneticBackgroundProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export default function MagneticBackground({ containerRef }: MagneticBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function getParticleColor(): string {
      return getComputedStyle(document.documentElement)
        .getPropertyValue("--particle")
        .trim() || "#93C5FD";
    }

    let particles: Particle[] = [];
    let animFrameId: number;
    let mouse = { x: -9999, y: -9999 };

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      canvas!.width = rect.width;
      canvas!.height = rect.height;
      particles = buildGrid(canvas!.width, canvas!.height);
    }

    function draw() {
      if (!canvas || !ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const color = getParticleColor();
      
      // Update physics for dots
      for (const p of particles) {
        if (!prefersReduced) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;
          const dist = Math.sqrt(distSq);

          if (dist < REPULSION_RADIUS && dist > 0) {
            const force = REPULSION_STRENGTH / (distSq + 1);
            p.vx -= (dx / dist) * force * 0.016;
            p.vy -= (dy / dist) * force * 0.016;
          }

          p.vx += (p.ox - p.x) * SPRING;
          p.vy += (p.oy - p.y) * SPRING;
          p.vx *= DAMPING;
          p.vy *= DAMPING;
          p.x += p.vx;
          p.y += p.vy;
        }
      }

      // Draw Weave (Lines)
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.8;
      
      for (const p of particles) {
        for (const n of p.neighbors) {
          const dx = p.x - n.x;
          const dy = p.y - n.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          // Max stretch distance before the thread "snaps" / fades out completely
          const maxStretch = 150; 
          
          if (dist < maxStretch) {
            const opacity = 1 - (dist / maxStretch);
            // Cap opacity so the weave stays subtle
            ctx.globalAlpha = opacity * 0.35; 
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // Draw Dots
      ctx.fillStyle = color;
      for (const p of particles) {
        ctx.globalAlpha = 0.6; // Slightly more visible than lines
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animFrameId = requestAnimationFrame(draw);
    }

    function onMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }

    function onMouseLeave() {
      mouse = { x: -9999, y: -9999 };
    }

    const ro = new ResizeObserver(() => {
      resize();
    });
    ro.observe(canvas);

    resize();
    draw();

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(animFrameId);
      ro.disconnect();
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        pointerEvents: "none",
      }}
    />
  );
}
