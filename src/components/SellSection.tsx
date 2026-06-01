"use client";

import { motion } from "framer-motion";
import { BarChart3, Globe, Lock, Handshake, Users, Lightbulb, ArrowRight, Check } from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Business Valuation",
    description: "Accurate, market-aligned valuations by certified professionals",
    color: "#D4AF37",
    highlight: true,
  },
  {
    icon: Globe,
    title: "Global Buyer Network",
    description: "1,200+ qualified buyers, PE firms and strategic acquirers",
    color: "#C9A96E",
  },
  {
    icon: Lock,
    title: "Confidential Marketing",
    description: "Sell without your staff, customers or competitors knowing",
    color: "#E8D5B0",
  },
  {
    icon: Handshake,
    title: "Deal Negotiation",
    description: "Expert negotiators securing maximum value on your behalf",
    color: "#10B981",
  },
  {
    icon: Users,
    title: "Succession Planning",
    description: "Plan for a smooth leadership transition post-sale",
    color: "#A78BFA",
  },
  {
    icon: Lightbulb,
    title: "Exit Strategy Advisory",
    description: "Bespoke advice to optimise your exit timing and structure",
    color: "#F59E0B",
  },
];

export default function SellSection() {
  return (
    <section
      id="sell"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #020617 0%, #0F172A 50%, #020617 100%)",
      }}
    >
      {/* Background glow */}
      <div
        className="absolute left-0 bottom-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(212,175,55,0.4), transparent)",
          transform: "translate(-30%, 30%)",
        }}
      />
      <div
        className="absolute right-1/4 top-0 w-72 h-72 rounded-full opacity-5 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,169,110,0.3), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#D4AF37" }}>
              For Business Owners
            </div>
            <h2
              className="text-4xl lg:text-5xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
            >
              Maximise The Value
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Of Your Exit
              </span>
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "#94A3B8" }}>
              You&apos;ve built something extraordinary. When the time comes to exit, CSTONE ensures you
              receive maximum value, find the right buyer, and navigate the process with complete
              confidence and confidentiality.
            </p>

            {/* Average multiple widget */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex flex-col p-6 rounded-2xl mb-8"
              style={{
                background: "rgba(212,175,55,0.06)",
                border: "1px solid rgba(212,175,55,0.2)",
              }}
            >
              <div className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: "#D4AF37" }}>
                Current Average Exit Multiple
              </div>
              <div
                className="text-5xl font-black"
                style={{
                  background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontFamily: "'Inter Tight', sans-serif",
                }}
              >
                4.8x
              </div>
              <div className="text-sm font-medium" style={{ color: "#94A3B8" }}>
                EBITDA across our sold listings
              </div>
            </motion.div>

            {/* Stats row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { value: "6–12", unit: "months", label: "Avg. sale timeline" },
                { value: "1,200+", unit: "", label: "Qualified buyers" },
                { value: "100%", unit: "", label: "Confidential process" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div
                    className="text-xl font-bold mb-0.5"
                    style={{
                      background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {item.value}
                    {item.unit && <span className="text-base"> {item.unit}</span>}
                  </div>
                  <div className="text-xs" style={{ color: "#64748B" }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              className="flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-lg transition-all duration-200 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #B8860B)",
                boxShadow: "0 0 30px rgba(212,175,55,0.3)",
                color: "#020617",
              }}
            >
              Get Your Business Valued
              <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* Right: Features */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                className="group flex items-start gap-4 p-5 rounded-2xl transition-all duration-300"
                style={{
                  background: feature.highlight
                    ? "rgba(212,175,55,0.05)"
                    : "rgba(255,255,255,0.03)",
                  border: feature.highlight
                    ? "1px solid rgba(212,175,55,0.2)"
                    : "1px solid rgba(255,255,255,0.06)",
                }}
                whileHover={{
                  borderColor: `${feature.color}40`,
                  x: 4,
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${feature.color}18`,
                    border: `1px solid ${feature.color}30`,
                  }}
                >
                  <feature.icon size={18} style={{ color: feature.color }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-white text-sm">{feature.title}</h3>
                    {feature.highlight && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-semibold"
                        style={{
                          background: "rgba(212,175,55,0.15)",
                          color: "#D4AF37",
                        }}
                      >
                        Free
                      </span>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "#64748B" }}>
                    {feature.description}
                  </p>
                </div>
                <Check size={14} className="flex-shrink-0 mt-0.5" style={{ color: feature.color }} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
