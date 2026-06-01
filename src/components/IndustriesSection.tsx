"use client";

import { motion } from "framer-motion";

const industries = [
  {
    icon: "🏨",
    name: "Hospitality",
    listings: 48,
    insight: "Strong post-pandemic recovery with record tourist spend in Edinburgh & Glasgow",
    color: "#F59E0B",
    size: "large",
  },
  {
    icon: "💻",
    name: "Technology",
    listings: 62,
    insight: "Scotland's tech sector growing at 18% YoY; SaaS multiples at premium",
    color: "#64748B",
    size: "large",
  },
  {
    icon: "🏥",
    name: "Healthcare",
    listings: 35,
    insight: "NHS contract demand creating stable recurring revenue opportunities",
    color: "#10B981",
    size: "large",
  },
  {
    icon: "🏗️",
    name: "Construction",
    listings: 29,
    insight: "Major infrastructure pipeline driving demand for established contractors",
    color: "#6366F1",
    size: "medium",
  },
  {
    icon: "🛍️",
    name: "Retail",
    listings: 41,
    insight: "Omnichannel operators showing strong EBITDA margins",
    color: "#EC4899",
    size: "medium",
  },
  {
    icon: "🏭",
    name: "Manufacturing",
    listings: 33,
    insight: "Defence & renewable energy supply chain businesses in high demand",
    color: "#8B5CF6",
    size: "medium",
  },
  {
    icon: "⚖️",
    name: "Prof. Services",
    listings: 27,
    insight: "Recurring professional practices attracting strong multiples",
    color: "#94A3B8",
    size: "small",
  },
  {
    icon: "🚚",
    name: "Logistics",
    listings: 22,
    insight: "Last-mile delivery demand creating acquisition opportunities",
    color: "#EF4444",
    size: "small",
  },
  {
    icon: "🚗",
    name: "Automotive",
    listings: 18,
    insight: "EV transition driving consolidation opportunities",
    color: "#F97316",
    size: "small",
  },
  {
    icon: "🏠",
    name: "Property",
    listings: 31,
    insight: "Commercial property management firms in strong demand",
    color: "#84CC16",
    size: "small",
  },
  {
    icon: "🎓",
    name: "Education",
    listings: 14,
    insight: "Private tuition and training providers growing post-COVID",
    color: "#A78BFA",
    size: "small",
  },
  {
    icon: "🍽️",
    name: "Food & Beverage",
    listings: 37,
    insight: "Scottish artisan food brands attracting international strategic buyers",
    color: "#FB923C",
    size: "small",
  },
];

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      className="py-24 lg:py-32 relative"
      style={{ backgroundColor: "#0D1321" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A96E" }}>
            Sector Coverage
          </div>
          <h2
            className="text-3xl lg:text-5xl font-bold"
            style={{ fontFamily: "'Inter Tight', sans-serif" }}
          >
            Industries We Serve
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Across Scotland
            </span>
          </h2>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 auto-rows-auto gap-4">
          {/* Large cards — span 2 cols and 2 rows */}
          {industries.slice(0, 3).map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="col-span-2 row-span-2 group relative rounded-2xl p-6 flex flex-col justify-between min-h-[180px] overflow-hidden cursor-pointer transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${industry.color}10, ${industry.color}05)`,
                border: `1px solid ${industry.color}20`,
              }}
              whileHover={{
                scale: 1.02,
                borderColor: `${industry.color}50`,
                boxShadow: `0 0 30px ${industry.color}15`,
              }}
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 pointer-events-none"
                style={{
                  background: `radial-gradient(circle, ${industry.color}, transparent)`,
                  transform: "translate(30%, -30%)",
                }}
              />
              <div>
                <div className="text-4xl mb-3">{industry.icon}</div>
                <h3 className="text-xl font-bold text-white mb-1">{industry.name}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#94A3B8" }}>
                  {industry.insight}
                </p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{
                    background: `${industry.color}20`,
                    color: industry.color,
                  }}
                >
                  {industry.listings} Active Listings
                </span>
                <span className="text-xs" style={{ color: industry.color }}>→</span>
              </div>
            </motion.div>
          ))}

          {/* Medium cards — span 2 cols */}
          {industries.slice(3, 6).map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.24 + i * 0.08 }}
              className="col-span-2 group relative rounded-2xl p-5 flex flex-col gap-3 overflow-hidden cursor-pointer transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${industry.color}08, ${industry.color}03)`,
                border: `1px solid ${industry.color}15`,
              }}
              whileHover={{
                scale: 1.02,
                borderColor: `${industry.color}40`,
                boxShadow: `0 0 20px ${industry.color}10`,
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{industry.icon}</span>
                <div>
                  <h3 className="font-bold text-white text-sm">{industry.name}</h3>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: `${industry.color}15`, color: industry.color }}
                  >
                    {industry.listings} Listings
                  </span>
                </div>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "#64748B" }}>
                {industry.insight}
              </p>
            </motion.div>
          ))}

          {/* Small cards — span 1 col */}
          {industries.slice(6).map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.48 + i * 0.05 }}
              className="col-span-1 sm:col-span-1 group relative rounded-2xl p-4 flex flex-col gap-2 overflow-hidden cursor-pointer transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${industry.color}07, ${industry.color}03)`,
                border: `1px solid ${industry.color}12`,
              }}
              whileHover={{
                scale: 1.03,
                borderColor: `${industry.color}35`,
              }}
            >
              <div className="text-2xl">{industry.icon}</div>
              <div className="font-semibold text-white text-xs">{industry.name}</div>
              <span
                className="text-xs px-2 py-0.5 rounded-full w-fit"
                style={{ background: `${industry.color}15`, color: industry.color }}
              >
                {industry.listings}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
