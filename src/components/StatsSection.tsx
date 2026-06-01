"use client";

import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { TrendingUp, CheckCircle, DollarSign, Users, Network } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: 500,
    suffix: "+",
    label: "Businesses Listed",
    description: "Verified acquisition opportunities",
    color: "#C9A96E",
  },
  {
    icon: CheckCircle,
    value: 340,
    suffix: "+",
    label: "Deals Completed",
    description: "Successfully closed transactions",
    color: "#E8D5B0",
  },
  {
    icon: DollarSign,
    value: 2.4,
    suffix: "B+",
    prefix: "£",
    decimals: 1,
    label: "Transaction Value",
    description: "Total deal value facilitated",
    color: "#D4AF37",
  },
  {
    icon: Users,
    value: 1200,
    suffix: "+",
    label: "Active Buyers",
    description: "Qualified acquisition prospects",
    color: "#C9A96E",
  },
  {
    icon: Network,
    value: 850,
    suffix: "+",
    label: "Investor Network",
    description: "PE firms, family offices & more",
    color: "#A78BFA",
  },
];

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      id="stats"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ backgroundColor: "#0D1321" }}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(rgba(201, 169, 110, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 169, 110, 0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <h2
              className="text-3xl lg:text-4xl font-bold"
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
            >
              Scotland&apos;s Business Transaction Data
            </h2>
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
              style={{
                background: "rgba(201, 169, 110, 0.1)",
                border: "1px solid rgba(201, 169, 110, 0.2)",
                color: "#C9A96E",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: "#C9A96E", animation: "pulse 2s infinite" }}
              />
              LIVE
            </div>
          </div>
          <p className="text-lg" style={{ color: "#94A3B8" }}>
            Real-time metrics from Scotland&apos;s most active M&amp;A platform
          </p>
        </motion.div>

        {/* Stats grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl p-6 transition-all duration-300 hover:scale-105 cursor-default"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(ellipse at center, ${stat.color}08 0%, transparent 70%)`,
                }}
              />

              {/* Icon */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: `${stat.color}18`,
                  border: `1px solid ${stat.color}30`,
                }}
              >
                <stat.icon size={18} style={{ color: stat.color }} />
              </div>

              {/* Value */}
              <div
                className="text-3xl lg:text-4xl font-black mb-1"
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                {inView ? (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2}
                    delay={i * 0.1}
                    decimals={stat.decimals || 0}
                    prefix={stat.prefix || ""}
                    suffix={stat.suffix}
                    style={{
                      background: `linear-gradient(135deg, ${stat.color}, ${stat.color}CC)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  />
                ) : (
                  <span
                    style={{
                      background: `linear-gradient(135deg, ${stat.color}, ${stat.color}CC)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.prefix}0{stat.suffix}
                  </span>
                )}
              </div>

              <div className="font-semibold text-sm text-white mb-1">{stat.label}</div>
              <div className="text-xs" style={{ color: "#64748B" }}>
                {stat.description}
              </div>

              {/* Sparkline decoration */}
              <div className="mt-4 flex items-end gap-0.5 h-8">
                {[30, 50, 40, 70, 60, 80, 65, 90, 75, 95].map((h, j) => (
                  <div
                    key={j}
                    className="flex-1 rounded-sm transition-all duration-300"
                    style={{
                      height: `${h}%`,
                      background: j === 9 ? stat.color : `${stat.color}40`,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
