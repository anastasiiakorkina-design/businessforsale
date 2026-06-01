"use client";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

const badges = [
  "Confidential Transactions",
  "Scotland-Wide Network",
  "Expert Advisory",
  "SME Specialists",
];

export default function Hero() {
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex items-center pt-20" style={{ backgroundColor: "#080C14" }}>
      {/* Subtle background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-[0.06] rounded-full"
          style={{ background: "radial-gradient(ellipse, #C9A96E, transparent)" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          {/* Pre-label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
            style={{ background: "rgba(201,169,110,0.1)", border: "1px solid rgba(201,169,110,0.25)", color: "#C9A96E" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E] animate-pulse" />
            Scotland&apos;s Business Acquisition Network
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight text-white mb-6"
            style={{ fontFamily: "'Inter Tight', sans-serif" }}
          >
            Buy or Sell a Business
            <br />
            <span style={{ background: "linear-gradient(135deg, #C9A96E, #D4AF37)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Across Scotland
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-[#8892A4] leading-relaxed mb-10 max-w-xl"
          >
            CSTONE connects ambitious buyers with quality Scottish businesses. Whether you&apos;re looking to exit, acquire, or understand your business value — we guide you through every step.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <button onClick={() => go("#listings")}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg font-semibold text-sm transition-all hover:opacity-90 hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #C9A96E, #D4AF37)", color: "#080C14" }}>
              Browse Businesses For Sale
              <ArrowRight size={16} />
            </button>
            <button onClick={() => go("#contact")}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg font-semibold text-sm border transition-all hover:border-[#C9A96E] hover:text-white text-[#8892A4]"
              style={{ borderColor: "rgba(201,169,110,0.25)" }}>
              Sell Your Business
            </button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            {badges.map(b => (
              <div key={b} className="flex items-center gap-2 text-sm text-[#8892A4]">
                <CheckCircle size={14} style={{ color: "#C9A96E" }} />
                {b}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 pt-10 border-t grid grid-cols-2 lg:grid-cols-4 gap-8"
          style={{ borderColor: "rgba(201,169,110,0.1)" }}
        >
          {[
            { value: "500+", label: "Businesses Listed" },
            { value: "340+", label: "Deals Completed" },
            { value: "£2.4B+", label: "Transaction Value" },
            { value: "1,200+", label: "Active Buyers" },
          ].map(s => (
            <div key={s.label}>
              <div className="text-3xl font-black mb-1" style={{ fontFamily: "'Inter Tight', sans-serif", background: "linear-gradient(135deg, #C9A96E, #D4AF37)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {s.value}
              </div>
              <div className="text-sm text-[#8892A4]">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
