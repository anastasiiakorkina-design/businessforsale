"use client";

import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";

const investorTypes = [
  { label: "Entrepreneurs", count: "210+", color: "#C9A96E", x: 50, y: 30 },
  { label: "Private Equity Firms", count: "45+", color: "#D4AF37", x: 75, y: 50 },
  { label: "Family Offices", count: "38+", color: "#10B981", x: 25, y: 55 },
  { label: "Corporate Buyers", count: "120+", color: "#A78BFA", x: 60, y: 75 },
  { label: "Strategic Acquirers", count: "95+", color: "#E8D5B0", x: 35, y: 25 },
  { label: "Acquisition Entrepreneurs", count: "342+", color: "#F59E0B", x: 80, y: 75 },
];

// SVG network visualization
function NetworkVisualization() {
  const nodes = [
    { cx: 200, cy: 150, r: 8, color: "#C9A96E" },
    { cx: 350, cy: 80, r: 12, color: "#D4AF37" },
    { cx: 480, cy: 200, r: 6, color: "#10B981" },
    { cx: 100, cy: 280, r: 10, color: "#A78BFA" },
    { cx: 300, cy: 300, r: 14, color: "#E8D5B0" },
    { cx: 420, cy: 350, r: 7, color: "#F59E0B" },
    { cx: 600, cy: 150, r: 9, color: "#EF4444" },
    { cx: 550, cy: 320, r: 11, color: "#C9A96E" },
    { cx: 150, cy: 400, r: 6, color: "#D4AF37" },
    { cx: 250, cy: 180, r: 8, color: "#10B981" },
  ];

  const connections = [
    [0, 1], [0, 3], [0, 4], [1, 2], [1, 6], [2, 6], [2, 7],
    [3, 4], [4, 5], [4, 8], [5, 7], [6, 7], [7, 5], [9, 0], [9, 1], [9, 4],
  ];

  return (
    <svg
      viewBox="0 0 700 480"
      className="w-full h-full"
      style={{ maxHeight: "300px" }}
    >
      {/* Connections */}
      {connections.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].cx}
          y1={nodes[a].cy}
          x2={nodes[b].cx}
          y2={nodes[b].cy}
          stroke="rgba(201,169,110,0.15)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: i * 0.05 }}
        />
      ))}

      {/* Nodes */}
      {nodes.map((node, i) => (
        <motion.g key={i}>
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r={node.r * 2.5}
            fill={node.color}
            opacity={0.06}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
          />
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            fill={node.color}
            opacity={0.8}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 + 0.1 }}
            style={{ filter: `drop-shadow(0 0 6px ${node.color})` }}
          />
        </motion.g>
      ))}
    </svg>
  );
}

export default function InvestorNetwork() {
  return (
    <section
      id="network"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ backgroundColor: "#0F172A" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(rgba(201, 169, 110, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 169, 110, 0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,169,110,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Lock size={14} style={{ color: "#D4AF37" }} />
              <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: "#D4AF37" }}>
                Exclusive Access
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
            >
              Join Scotland&apos;s Premier
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Acquisition Network
              </span>
            </h2>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: "#94A3B8" }}>
              CSTONE&apos;s private network brings together the most active acquirers, investors, and
              advisors in Scottish M&amp;A. Gain access to off-market deals, peer insights, and
              Scotland&apos;s most curated business acquisition community.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { value: "850+", label: "Network Members" },
                { value: "£500M+", label: "Capital Available" },
                { value: "Weekly", label: "New Opportunities" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl p-4 text-center"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div
                    className="text-xl font-black mb-1"
                    style={{
                      background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs" style={{ color: "#64748B" }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Investor type cards */}
            <div className="flex flex-wrap gap-2 mb-8">
              {investorTypes.map((type) => (
                <div
                  key={type.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium"
                  style={{
                    background: `${type.color}10`,
                    border: `1px solid ${type.color}25`,
                    color: type.color,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: type.color }}
                  />
                  {type.label}
                  <span className="opacity-60">{type.count}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <button
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-all duration-200 hover:scale-105"
                style={{
                  border: "2px solid rgba(212,175,55,0.5)",
                  color: "#D4AF37",
                  background: "rgba(212,175,55,0.05)",
                }}
              >
                Apply For Network Access
                <ArrowRight size={16} />
              </button>
              <p className="text-xs mt-2 sm:mt-4" style={{ color: "#475569" }}>
                By invitation and application only
              </p>
            </div>
          </motion.div>

          {/* Right: Network viz */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div
              className="rounded-2xl p-6 relative overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <NetworkVisualization />

              {/* Center label overlay */}
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{ background: "radial-gradient(circle at center, transparent 40%, rgba(15,23,42,0.3) 100%)" }}
              >
                <div className="text-center">
                  <div
                    className="text-3xl font-black"
                    style={{
                      background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    850+
                  </div>
                  <div className="text-xs font-medium" style={{ color: "#94A3B8" }}>
                    Active Members
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
