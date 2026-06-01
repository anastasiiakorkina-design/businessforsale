"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Shield, Lock, Globe, Star } from "lucide-react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: Particle[] = [];
    const PARTICLE_COUNT = 80;
    const CONNECTION_DISTANCE = 120;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw grid
      ctx.strokeStyle = "rgba(37, 99, 235, 0.04)";
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Update & draw particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.5)";
        ctx.fill();
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DISTANCE) {
            const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.7 }}
    />
  );
}

const floatingStats = [
  { value: "£2.4B+", label: "Transactions", delay: 0.8 },
  { value: "500+", label: "Deals Closed", delay: 1.0 },
  { value: "Scotland-Wide", label: "Network", delay: 1.2 },
];

const trustBadges = [
  { icon: Shield, text: "Confidential Transactions" },
  { icon: Lock, text: "Expert Advisory" },
  { icon: Globe, text: "Scotland-Wide Network" },
  { icon: Star, text: "Premium Opportunities" },
];

// Scotland-inspired SVG silhouette (simplified map shape)
function ScotlandSilhouette() {
  return (
    <svg
      viewBox="0 0 200 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute right-0 top-1/2 -translate-y-1/2 h-[70%] opacity-5 pointer-events-none"
      style={{ maxWidth: "300px" }}
    >
      <path
        d="M100 10 C120 15 145 20 155 35 C165 50 170 60 168 80 C166 100 175 115 170 130 C165 145 155 155 160 170 C165 185 170 195 160 210 C150 225 140 228 130 240 C120 252 115 265 100 275 C85 265 80 252 70 240 C60 228 50 225 40 210 C30 195 35 185 40 170 C45 155 35 145 30 130 C25 115 34 100 32 80 C30 60 35 50 45 35 C55 20 80 15 100 10Z"
        fill="currentColor"
        className="text-blue-400"
      />
      <path
        d="M85 30 C90 25 110 25 115 30 C120 35 118 45 115 50 C112 55 105 58 100 58 C95 58 88 55 85 50 C82 45 80 35 85 30Z"
        fill="currentColor"
        className="text-blue-300"
        opacity="0.5"
      />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: "#020617" }}
    >
      <ParticleCanvas />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(37,99,235,0.07) 0%, transparent 70%)",
        }}
      />

      <ScotlandSilhouette />

      {/* Floating stat badges */}
      <div className="absolute top-32 right-8 lg:right-24 hidden lg:flex flex-col gap-4 z-10">
        {floatingStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: stat.delay }}
            className="glass rounded-xl px-4 py-3 text-right animate-float"
            style={{ animationDelay: `${i * 0.5}s` }}
          >
            <div
              className="text-lg font-bold"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {stat.value}
            </div>
            <div className="text-xs" style={{ color: "#94A3B8" }}>
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl">
          {/* Pre-headline tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase"
              style={{
                background: "rgba(37,99,235,0.1)",
                border: "1px solid rgba(37,99,235,0.3)",
                color: "#38BDF8",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  backgroundColor: "#00E5FF",
                  boxShadow: "0 0 8px #00E5FF",
                }}
              />
              Scotland&apos;s #1 Business Acquisition Platform
            </div>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight mb-6"
            style={{ fontFamily: "'Inter Tight', sans-serif" }}
          >
            <span className="text-white">Connecting Buyers</span>
            <br />
            <span className="text-white">With Scotland&apos;s</span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #2563EB, #38BDF8, #00E5FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Best Business
            </span>
            <br />
            <span className="text-white">Opportunities</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg lg:text-xl mb-10 max-w-2xl leading-relaxed"
            style={{ color: "#94A3B8" }}
          >
            CSTONE is Scotland&apos;s premier M&A advisory platform — connecting ambitious entrepreneurs,
            investors, and corporate buyers with verified, high-quality business acquisition opportunities
            across Edinburgh, Glasgow, Aberdeen, and beyond.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <button
              onClick={() => document.querySelector("#listings")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 rounded-xl text-white font-bold text-base transition-all duration-200 hover:scale-105 hover:shadow-xl"
              style={{
                background: "linear-gradient(135deg, #2563EB, #0EA5E9)",
                boxShadow: "0 0 30px rgba(37,99,235,0.35)",
              }}
            >
              Browse Businesses
            </button>
            <button
              onClick={() => document.querySelector("#sell")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 hover:scale-105"
              style={{
                border: "1px solid rgba(255,255,255,0.2)",
                color: "#fff",
                background: "rgba(255,255,255,0.04)",
              }}
            >
              Sell Your Business
            </button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap gap-4 lg:gap-6"
          >
            {trustBadges.map((badge) => (
              <div key={badge.text} className="flex items-center gap-2">
                <badge.icon
                  size={14}
                  style={{ color: "#38BDF8", flexShrink: 0 }}
                />
                <span className="text-sm font-medium" style={{ color: "#94A3B8" }}>
                  {badge.text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: "#94A3B8" }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={18} style={{ color: "#38BDF8" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
