"use client";
import { motion } from "framer-motion";

const steps = [
  { n: "01", title: "Free Consultation", desc: "We start with a confidential conversation to understand your goals, whether buying or selling, and outline the best approach for your situation." },
  { n: "02", title: "Business Valuation", desc: "Our team produces a detailed market valuation report, benchmarked against comparable transactions across Scotland and the UK." },
  { n: "03", title: "Confidential Marketing", desc: "Your business is discreetly marketed to our database of 1,200+ pre-qualified buyers and investors — without public advertising." },
  { n: "04", title: "Buyer Screening", desc: "All interested parties sign NDAs and are financially qualified before receiving any business information." },
  { n: "05", title: "Negotiation & Heads of Terms", desc: "We manage the negotiation process on your behalf to achieve the best outcome, then agree Heads of Terms with the preferred buyer." },
  { n: "06", title: "Completion", desc: "Working alongside your legal advisors, we coordinate through due diligence and legal completion to ensure a smooth transaction." },
];

export default function Process() {
  return (
    <section id="process" className="py-24" style={{ backgroundColor: "#0D1321" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A96E" }}>How It Works</p>
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Our Deal Process
          </h2>
          <p className="text-[#8892A4] max-w-lg">
            A proven, structured approach to buying and selling businesses — from first conversation to final completion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="p-8 rounded-2xl relative"
              style={{ background: "#141C2E", border: "1px solid rgba(201,169,110,0.1)" }}
            >
              <div className="text-5xl font-black mb-4 opacity-20" style={{ fontFamily: "'Inter Tight', sans-serif", color: "#C9A96E" }}>
                {s.n}
              </div>
              <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                {s.title}
              </h3>
              <p className="text-[#8892A4] text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
