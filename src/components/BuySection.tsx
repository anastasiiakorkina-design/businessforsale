"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Search, Users, Network, Briefcase, ArrowRight } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Verified Opportunities",
    description: "Every listing is verified and qualified before reaching our platform.",
    color: "#C9A96E",
  },
  {
    icon: Lock,
    title: "Confidential Listings",
    description: "Access sensitive business information protected by signed NDAs.",
    color: "#C9A96E",
  },
  {
    icon: Search,
    title: "Professional Due Diligence",
    description: "Our team supports your entire due diligence process from day one.",
    color: "#D4AF37",
  },
  {
    icon: Users,
    title: "Acquisition Support",
    description: "Dedicated acquisition specialists guide you through every step.",
    color: "#D4AF37",
  },
  {
    icon: Network,
    title: "Investor Introductions",
    description: "Access to our network of 850+ investors and funding partners.",
    color: "#A78BFA",
  },
  {
    icon: Briefcase,
    title: "Deal Structuring",
    description: "Expert advice on consideration, earnouts and deal structures.",
    color: "#10B981",
  },
];

const steps = [
  { number: "01", label: "Register" },
  { number: "02", label: "Browse" },
  { number: "03", label: "Acquire" },
];

export default function BuySection() {
  return (
    <section
      id="buy"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ backgroundColor: "#0F172A" }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(201, 169, 110, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 169, 110, 0.04) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute right-0 top-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,169,110,0.4), transparent)",
          transform: "translate(30%, -30%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A96E" }}>
              For Buyers
            </div>
            <h2
              className="text-4xl lg:text-5xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
            >
              Acquire Scotland&apos;s
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Best Businesses
              </span>
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "#94A3B8" }}>
              CSTONE gives acquisition entrepreneurs, investors, and corporate buyers exclusive access
              to Scotland&apos;s finest verified business opportunities — all fully screened and ready
              for serious discussion.
            </p>

            {/* Process steps */}
            <div
              className="flex items-center gap-4 mb-10 p-5 rounded-2xl"
              style={{
                background: "rgba(201,169,110,0.06)",
                border: "1px solid rgba(201,169,110,0.15)",
              }}
            >
              {steps.map((step, i) => (
                <div key={step.number} className="flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold mb-1"
                      style={{
                        background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                        color: "#fff",
                      }}
                    >
                      {step.number}
                    </div>
                    <span className="text-xs font-medium text-white">{step.label}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <ArrowRight size={16} className="mb-4" style={{ color: "#C9A96E" }} />
                  )}
                </div>
              ))}
            </div>

            <button
              className="flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold transition-all duration-200 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                color: "#080C14",
                boxShadow: "0 0 30px rgba(201,169,110,0.3)",
              }}
            >
              Start Acquisition Search
              <ArrowRight size={16} />
            </button>
          </motion.div>

          {/* Right: Benefits grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                className="group p-5 rounded-2xl transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
                whileHover={{
                  borderColor: `${benefit.color}40`,
                  background: `${benefit.color}08`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{
                    background: `${benefit.color}18`,
                    border: `1px solid ${benefit.color}30`,
                    boxShadow: `0 0 15px ${benefit.color}20`,
                  }}
                >
                  <benefit.icon size={18} style={{ color: benefit.color }} />
                </div>
                <h3 className="font-bold text-sm text-white mb-1">{benefit.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#64748B" }}>
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
