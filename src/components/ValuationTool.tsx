"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";

const industryMultiples: Record<string, { low: number; high: number }> = {
  Technology: { low: 6, high: 10 },
  Healthcare: { low: 5, high: 8 },
  "Prof. Services": { low: 4, high: 7 },
  Hospitality: { low: 3, high: 5 },
  Manufacturing: { low: 3.5, high: 6 },
  Retail: { low: 2.5, high: 5 },
  Construction: { low: 3, high: 5.5 },
  Logistics: { low: 3, high: 5 },
  Food: { low: 3, high: 5 },
  Education: { low: 4, high: 7 },
  Automotive: { low: 2.5, high: 4.5 },
  Property: { low: 4, high: 7 },
};

const growthMultipliers: Record<string, number> = {
  Declining: 0.7,
  Stable: 1.0,
  "5-15%": 1.15,
  "15-30%": 1.3,
  "30%+": 1.5,
};

const employeeMultipliers: Record<string, number> = {
  "1-10": 0.9,
  "11-50": 1.0,
  "51-200": 1.1,
  "200+": 1.15,
};

const yearsMultipliers: Record<string, number> = {
  "<2": 0.7,
  "2-5": 0.9,
  "5-10": 1.0,
  "10+": 1.1,
};

function formatCurrency(val: number): string {
  if (val >= 1_000_000) return `£${(val / 1_000_000).toFixed(2)}M`;
  if (val >= 1_000) return `£${(val / 1_000).toFixed(0)}K`;
  return `£${val.toFixed(0)}`;
}

function getMarketPosition(multiple: number): { label: string; color: string; pct: number } {
  if (multiple < 3) return { label: "Below Market", color: "#EF4444", pct: 20 };
  if (multiple < 4.5) return { label: "Average", color: "#F59E0B", pct: 45 };
  if (multiple < 6) return { label: "Strong", color: "#C9A96E", pct: 70 };
  return { label: "Premium", color: "#10B981", pct: 90 };
}

export default function ValuationTool() {
  const [revenue, setRevenue] = useState(1000000);
  const [ebitda, setEbitda] = useState(250000);
  const [industry, setIndustry] = useState("Technology");
  const [employees, setEmployees] = useState("11-50");
  const [growth, setGrowth] = useState("5-15%");
  const [years, setYears] = useState("5-10");
  const [result, setResult] = useState({ low: 0, high: 0, mid: 0, ebitdaMult: 0, revMult: 0 });

  useEffect(() => {
    const mults = industryMultiples[industry] || { low: 3, high: 6 };
    const growthMult = growthMultipliers[growth] || 1;
    const empMult = employeeMultipliers[employees] || 1;
    const yearsMult = yearsMultipliers[years] || 1;

    const baseMultLow = mults.low * growthMult * empMult * yearsMult;
    const baseMultHigh = mults.high * growthMult * empMult * yearsMult;

    const midMult = (baseMultLow + baseMultHigh) / 2;
    const lowVal = ebitda * baseMultLow;
    const highVal = ebitda * baseMultHigh;
    const midVal = ebitda * midMult;
    const revMult = revenue > 0 ? midVal / revenue : 0;

    setResult({
      low: lowVal,
      high: highVal,
      mid: midVal,
      ebitdaMult: midMult,
      revMult,
    });
  }, [revenue, ebitda, industry, employees, growth, years]);

  const position = getMarketPosition(result.ebitdaMult);

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-sm font-medium text-white transition-all";
  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    fontFamily: "'Inter', sans-serif",
  };

  return (
    <section
      id="valuation"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ backgroundColor: "#020617" }}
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
            Free Tool
          </div>
          <h2
            className="text-3xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Inter Tight', sans-serif" }}
          >
            Get Your Business
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Valuation
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#94A3B8" }}>
            Our intelligent valuation engine uses real Scottish M&amp;A market data to give you an
            accurate estimate in seconds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT: Input panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl p-8"
            style={{
              background: "rgba(15,23,42,0.9)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <h3 className="text-xl font-bold mb-8 text-white">Business Information</h3>

            <div className="flex flex-col gap-6">
              {/* Revenue */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium" style={{ color: "#94A3B8" }}>
                    Annual Revenue
                  </label>
                  <span className="text-sm font-bold text-white">{formatCurrency(revenue)}</span>
                </div>
                <input
                  type="range"
                  min={50000}
                  max={10000000}
                  step={50000}
                  value={revenue}
                  onChange={(e) => setRevenue(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs mt-1" style={{ color: "#475569" }}>
                  <span>£50K</span><span>£10M</span>
                </div>
              </div>

              {/* EBITDA */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium" style={{ color: "#94A3B8" }}>
                    Annual Profit / EBITDA
                  </label>
                  <span className="text-sm font-bold text-white">{formatCurrency(ebitda)}</span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={2000000}
                  step={10000}
                  value={ebitda}
                  onChange={(e) => setEbitda(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs mt-1" style={{ color: "#475569" }}>
                  <span>£10K</span><span>£2M</span>
                </div>
              </div>

              {/* Industry */}
              <div>
                <label className="text-sm font-medium mb-2 block" style={{ color: "#94A3B8" }}>
                  Industry
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className={inputClass}
                  style={inputStyle}
                >
                  {Object.keys(industryMultiples).map((ind) => (
                    <option key={ind} value={ind} style={{ background: "#0F172A" }}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>

              {/* Employees */}
              <div>
                <label className="text-sm font-medium mb-2 block" style={{ color: "#94A3B8" }}>
                  Number of Employees
                </label>
                <select
                  value={employees}
                  onChange={(e) => setEmployees(e.target.value)}
                  className={inputClass}
                  style={inputStyle}
                >
                  {["1-10", "11-50", "51-200", "200+"].map((e) => (
                    <option key={e} value={e} style={{ background: "#0F172A" }}>
                      {e} employees
                    </option>
                  ))}
                </select>
              </div>

              {/* Growth rate */}
              <div>
                <label className="text-sm font-medium mb-2 block" style={{ color: "#94A3B8" }}>
                  Growth Rate
                </label>
                <select
                  value={growth}
                  onChange={(e) => setGrowth(e.target.value)}
                  className={inputClass}
                  style={inputStyle}
                >
                  {Object.keys(growthMultipliers).map((g) => (
                    <option key={g} value={g} style={{ background: "#0F172A" }}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              {/* Years trading */}
              <div>
                <label className="text-sm font-medium mb-2 block" style={{ color: "#94A3B8" }}>
                  Years Trading
                </label>
                <select
                  value={years}
                  onChange={(e) => setYears(e.target.value)}
                  className={inputClass}
                  style={inputStyle}
                >
                  {["<2", "2-5", "5-10", "10+"].map((y) => (
                    <option key={y} value={y} style={{ background: "#0F172A" }}>
                      {y} years
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Output panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl p-8 flex flex-col gap-6"
            style={{
              background: "linear-gradient(135deg, rgba(30,20,60,0.9), rgba(15,23,42,0.9))",
              border: "1px solid rgba(212,175,55,0.2)",
            }}
          >
            <div>
              <div className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: "#D4AF37" }}>
                Estimated Business Value
              </div>
              <motion.div
                key={result.mid}
                initial={{ scale: 0.95, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-5xl lg:text-6xl font-black"
                style={{
                  background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontFamily: "'Inter Tight', sans-serif",
                }}
              >
                {formatCurrency(result.mid)}
              </motion.div>
              <div className="mt-2 text-sm" style={{ color: "#94A3B8" }}>
                Range:{" "}
                <span className="text-white font-medium">{formatCurrency(result.low)}</span>
                {" "}—{" "}
                <span className="text-white font-medium">{formatCurrency(result.high)}</span>
              </div>
            </div>

            {/* Multiples */}
            <div className="grid grid-cols-2 gap-4">
              <div
                className="rounded-xl p-4"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div className="text-xs mb-1" style={{ color: "#64748B" }}>Revenue Multiple</div>
                <div
                  className="text-2xl font-bold"
                  style={{
                    background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {result.revMult.toFixed(1)}x
                </div>
                <div className="text-xs" style={{ color: "#64748B" }}>Revenue</div>
              </div>
              <div
                className="rounded-xl p-4"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div className="text-xs mb-1" style={{ color: "#64748B" }}>EBITDA Multiple</div>
                <div
                  className="text-2xl font-bold"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {result.ebitdaMult.toFixed(1)}x
                </div>
                <div className="text-xs" style={{ color: "#64748B" }}>EBITDA</div>
              </div>
            </div>

            {/* Market position gauge */}
            <div>
              <div className="flex justify-between mb-2 text-sm">
                <span style={{ color: "#94A3B8" }}>Market Position</span>
                <span className="font-bold" style={{ color: position.color }}>
                  {position.label}
                </span>
              </div>
              <div
                className="w-full h-2 rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                <motion.div
                  key={position.pct}
                  initial={{ width: 0 }}
                  animate={{ width: `${position.pct}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, #EF4444, ${position.color})` }}
                />
              </div>
              <div
                className="flex justify-between text-xs mt-1"
                style={{ color: "#475569" }}
              >
                <span>Below Market</span>
                <span>Average</span>
                <span>Strong</span>
                <span>Premium</span>
              </div>
            </div>

            {/* Disclaimer */}
            <div
              className="flex items-start gap-2 p-3 rounded-xl text-xs"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.04)",
                color: "#475569",
              }}
            >
              <Info size={12} className="mt-0.5 flex-shrink-0" style={{ color: "#64748B" }} />
              This tool provides indicative values only. Final valuations depend on financial
              verification, market conditions, and individual business circumstances. Consult our
              advisors for a professional valuation.
            </div>

            {/* CTA */}
            <button
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-bold transition-all duration-200 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #B8860B)",
                color: "#020617",
                boxShadow: "0 0 25px rgba(212,175,55,0.25)",
              }}
            >
              Book Free Consultation
              <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
