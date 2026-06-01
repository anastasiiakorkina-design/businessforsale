"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, BarChart3, Megaphone, UserCheck, Handshake, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Initial Consultation",
    description:
      "We begin with a confidential, no-obligation meeting to understand your goals, timeline, and expectations. Our advisors conduct a preliminary review of your business and outline the optimal path to achieving your objectives.",
    timeline: "1–2 weeks",
    color: "#C9A96E",
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Business Valuation",
    description:
      "Our certified valuation team conducts a comprehensive appraisal using EBITDA multiples, comparable transactions, and market conditions. You receive a detailed valuation report with supporting analysis.",
    timeline: "2–4 weeks",
    color: "#C9A96E",
  },
  {
    number: "03",
    icon: Megaphone,
    title: "Confidential Marketing",
    description:
      "We create a compelling Information Memorandum and approach our network of 1,200+ qualified buyers under NDA. Your business is marketed discreetly — no public advertising, no staff knowledge.",
    timeline: "Ongoing",
    color: "#D4AF37",
  },
  {
    number: "04",
    icon: UserCheck,
    title: "Buyer Screening",
    description:
      "Every prospective buyer signs an NDA before receiving your details. We conduct financial qualification checks, verify acquisition intent, and shortlist only serious candidates.",
    timeline: "2–6 weeks",
    color: "#D4AF37",
  },
  {
    number: "05",
    icon: Handshake,
    title: "Negotiation & Heads of Terms",
    description:
      "We manage all buyer negotiations, protecting your interests at every stage. Once the right buyer is identified, we structure the Heads of Terms covering price, payment structure, and transition arrangements.",
    timeline: "4–8 weeks",
    color: "#A78BFA",
  },
  {
    number: "06",
    icon: CheckCircle,
    title: "Completion",
    description:
      "Our team works alongside your solicitors to manage the legal process, satisfy due diligence requirements, and ensure a smooth completion. We remain on hand through handover and beyond.",
    timeline: "4–12 weeks",
    color: "#10B981",
  },
];

export default function DealProcess() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ backgroundColor: "#0F172A" }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(201, 169, 110, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 169, 110, 0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A96E" }}>
            How We Work
          </div>
          <h2
            className="text-3xl lg:text-5xl font-bold"
            style={{ fontFamily: "'Inter Tight', sans-serif" }}
          >
            Our{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Deal Process
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Timeline steps */}
          <div className="relative">
            {/* Connecting line */}
            <div
              className="absolute left-6 top-6 bottom-6 w-0.5"
              style={{ background: "rgba(201,169,110,0.15)" }}
            />
            {/* Active progress line */}
            <motion.div
              className="absolute left-6 top-6 w-0.5"
              style={{ background: "linear-gradient(180deg, #C9A96E, #D4AF37)" }}
              animate={{ height: `${((activeStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />

            <div className="flex flex-col gap-2">
              {steps.map((step, i) => (
                <motion.button
                  key={step.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  onClick={() => setActiveStep(i)}
                  className="flex items-start gap-6 p-4 rounded-2xl text-left transition-all duration-300 relative"
                  style={{
                    background: i === activeStep ? `${step.color}10` : "transparent",
                    border: i === activeStep ? `1px solid ${step.color}25` : "1px solid transparent",
                  }}
                >
                  {/* Step indicator */}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 relative z-10"
                    style={{
                      background:
                        i <= activeStep
                          ? `linear-gradient(135deg, ${step.color}, ${step.color}AA)`
                          : "rgba(255,255,255,0.05)",
                      border: `2px solid ${i <= activeStep ? step.color : "rgba(255,255,255,0.08)"}`,
                      boxShadow: i === activeStep ? `0 0 20px ${step.color}40` : "none",
                    }}
                  >
                    <step.icon
                      size={18}
                      style={{ color: i <= activeStep ? "#fff" : "#475569" }}
                    />
                  </div>

                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span
                        className="text-xs font-bold tracking-wider"
                        style={{ color: i <= activeStep ? step.color : "#475569" }}
                      >
                        STEP {step.number}
                      </span>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: `${step.color}15`,
                          color: step.color,
                          opacity: i <= activeStep ? 1 : 0.4,
                        }}
                      >
                        {step.timeline}
                      </span>
                    </div>
                    <h3
                      className="font-bold text-base"
                      style={{ color: i <= activeStep ? "#fff" : "#64748B" }}
                    >
                      {step.title}
                    </h3>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Right: Active step detail */}
          <div className="lg:sticky lg:top-24">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl p-8"
              style={{
                background: `linear-gradient(135deg, ${steps[activeStep].color}08, rgba(15,23,42,0.9))`,
                border: `1px solid ${steps[activeStep].color}25`,
              }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{
                  background: `linear-gradient(135deg, ${steps[activeStep].color}, ${steps[activeStep].color}AA)`,
                  boxShadow: `0 0 30px ${steps[activeStep].color}40`,
                }}
              >
                {(() => {
                  const StepIcon = steps[activeStep].icon;
                  return <StepIcon size={28} style={{ color: "#fff" }} />;
                })()}
              </div>

              <div
                className="text-sm font-bold tracking-wider mb-2"
                style={{ color: steps[activeStep].color }}
              >
                STEP {steps[activeStep].number}
              </div>
              <h3
                className="text-2xl font-bold mb-4 text-white"
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                {steps[activeStep].title}
              </h3>
              <p className="text-base leading-relaxed mb-6" style={{ color: "#94A3B8" }}>
                {steps[activeStep].description}
              </p>

              <div
                className="flex items-center gap-3 p-4 rounded-xl"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${steps[activeStep].color}20` }}
                >
                  <span style={{ color: steps[activeStep].color, fontSize: "12px" }}>⏱</span>
                </div>
                <div>
                  <div className="text-xs" style={{ color: "#64748B" }}>Typical Timeline</div>
                  <div className="text-sm font-bold text-white">{steps[activeStep].timeline}</div>
                </div>
              </div>

              {/* Navigation dots */}
              <div className="flex gap-2 mt-6">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === activeStep ? "24px" : "8px",
                      height: "8px",
                      background:
                        i === activeStep
                          ? steps[activeStep].color
                          : i < activeStep
                          ? `${steps[activeStep].color}50`
                          : "rgba(255,255,255,0.1)",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
