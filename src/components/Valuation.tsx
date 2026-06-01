"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const industryMultiples: Record<string, { low: number; high: number }> = {
  "Technology / SaaS": { low: 5, high: 9 },
  "Healthcare": { low: 4, high: 7 },
  "Professional Services": { low: 3, high: 5 },
  "Hospitality": { low: 3, high: 5 },
  "Manufacturing": { low: 3, high: 6 },
  "Construction": { low: 2.5, high: 4.5 },
  "Retail": { low: 2, high: 4 },
  "Logistics": { low: 3, high: 5 },
  "Food & Beverage": { low: 2.5, high: 4 },
  "Other": { low: 2.5, high: 4.5 },
};

function fmt(n: number) {
  if (n >= 1000000) return `£${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `£${Math.round(n / 1000)}K`;
  return `£${n}`;
}

export default function Valuation() {
  const [revenue, setRevenue] = useState(1000000);
  const [ebitda, setEbitda] = useState(200000);
  const [industry, setIndustry] = useState("Professional Services");
  const [growth, setGrowth] = useState("Stable");

  const mult = industryMultiples[industry] || { low: 3, high: 5 };
  const growthAdj = growth === "30%+" ? 1.3 : growth === "15–30%" ? 1.15 : growth === "5–15%" ? 1.05 : growth === "Declining" ? 0.85 : 1;
  const low = Math.round(ebitda * mult.low * growthAdj);
  const high = Math.round(ebitda * mult.high * growthAdj);
  const mid = Math.round((low + high) / 2);

  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="valuation" className="py-24" style={{ backgroundColor: "#080C14" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A96E" }}>Free Tool</p>
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Business Valuation Calculator
          </h2>
          <p className="text-[#8892A4] max-w-lg">
            Get an indicative value for your business in seconds. For a detailed professional valuation, contact our team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-2xl space-y-7"
            style={{ background: "#0D1321", border: "1px solid rgba(201,169,110,0.12)" }}
          >
            <h3 className="text-lg font-bold text-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Your Business Details</h3>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#8892A4]">Annual Revenue</label>
                <span className="text-sm font-bold text-white">{fmt(revenue)}</span>
              </div>
              <input type="range" min={100000} max={10000000} step={50000} value={revenue} onChange={e => setRevenue(+e.target.value)} className="w-full" />
              <div className="flex justify-between text-xs text-[#8892A4] mt-1"><span>£100K</span><span>£10M</span></div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#8892A4]">Annual EBITDA / Profit</label>
                <span className="text-sm font-bold text-white">{fmt(ebitda)}</span>
              </div>
              <input type="range" min={20000} max={2000000} step={10000} value={ebitda} onChange={e => setEbitda(+e.target.value)} className="w-full" />
              <div className="flex justify-between text-xs text-[#8892A4] mt-1"><span>£20K</span><span>£2M</span></div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#8892A4] block mb-2">Industry Sector</label>
              <select value={industry} onChange={e => setIndustry(e.target.value)}
                className="w-full h-12 px-4 rounded-lg text-sm text-white bg-[#141C2E]"
                style={{ border: "1px solid rgba(201,169,110,0.15)" }}>
                {Object.keys(industryMultiples).map(k => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#8892A4] block mb-2">Revenue Growth Rate</label>
              <select value={growth} onChange={e => setGrowth(e.target.value)}
                className="w-full h-12 px-4 rounded-lg text-sm text-white bg-[#141C2E]"
                style={{ border: "1px solid rgba(201,169,110,0.15)" }}>
                {["Declining", "Stable", "5–15%", "15–30%", "30%+"].map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
          </motion.div>

          {/* Output */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-2xl flex flex-col justify-between"
            style={{ background: "#0D1321", border: "1px solid rgba(201,169,110,0.2)" }}
          >
            <div>
              <h3 className="text-lg font-bold text-white mb-6" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Estimated Business Value</h3>
              <div className="mb-2">
                <div className="text-5xl lg:text-6xl font-black mb-1" style={{ fontFamily: "'Inter Tight', sans-serif", background: "linear-gradient(135deg, #C9A96E, #D4AF37)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  {fmt(mid)}
                </div>
                <div className="text-[#8892A4] text-sm">Range: {fmt(low)} – {fmt(high)}</div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: "rgba(201,169,110,0.1)" }}>
                  <span className="text-sm text-[#8892A4]">EBITDA Multiple Applied</span>
                  <span className="text-sm font-bold text-white">{mult.low}x – {mult.high}x</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: "rgba(201,169,110,0.1)" }}>
                  <span className="text-sm text-[#8892A4]">Revenue Multiple</span>
                  <span className="text-sm font-bold text-white">{(mid / revenue).toFixed(1)}x</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: "rgba(201,169,110,0.1)" }}>
                  <span className="text-sm text-[#8892A4]">Sector</span>
                  <span className="text-sm font-bold text-white">{industry}</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-xs text-[#8892A4] mb-5">This is an indicative estimate only. A professional valuation from our team will be significantly more detailed and accurate.</p>
              <button onClick={() => go("#contact")}
                className="w-full py-3.5 rounded-lg font-semibold text-sm transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #C9A96E, #D4AF37)", color: "#080C14" }}>
                Book a Free Professional Valuation
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
