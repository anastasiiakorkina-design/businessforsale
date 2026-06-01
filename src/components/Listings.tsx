"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, TrendingUp, Lock } from "lucide-react";

const listings = [
  {
    id: 1,
    title: "Hotel & Events Venue",
    industry: "Hospitality",
    location: "Edinburgh",
    revenue: "£2.1M",
    ebitda: "£420K",
    price: "£3.2M – £3.8M",
    highlights: ["12-bedroom boutique hotel", "Established events business", "Strong repeat clientele"],
    ref: "CST-001",
  },
  {
    id: 2,
    title: "Industrial Manufacturing Company",
    industry: "Manufacturing",
    location: "Glasgow",
    revenue: "£4.8M",
    ebitda: "£960K",
    price: "£6M – £7.5M",
    highlights: ["40-year trading history", "Long-term supply contracts", "Experienced management team"],
    ref: "CST-002",
  },
  {
    id: 3,
    title: "Healthcare Services Group",
    industry: "Healthcare",
    location: "Aberdeen",
    revenue: "£1.8M",
    ebitda: "£380K",
    price: "£2.4M – £3M",
    highlights: ["NHS & private contracts", "CQC registered", "Growth pipeline secured"],
    ref: "CST-003",
  },
  {
    id: 4,
    title: "SaaS Technology Platform",
    industry: "Technology",
    location: "Edinburgh",
    revenue: "£890K",
    ebitda: "£312K",
    price: "£1.8M – £2.4M",
    highlights: ["Recurring subscription revenue", "300+ B2B clients", "Scalable product"],
    ref: "CST-004",
  },
  {
    id: 5,
    title: "Logistics & Distribution Business",
    industry: "Logistics",
    location: "Dundee",
    revenue: "£3.2M",
    ebitda: "£640K",
    price: "£4.2M – £5M",
    highlights: ["Established fleet owned outright", "Key retail contracts", "Nationwide coverage"],
    ref: "CST-005",
  },
  {
    id: 6,
    title: "Accountancy & Advisory Practice",
    industry: "Professional Services",
    location: "Glasgow",
    revenue: "£1.1M",
    ebitda: "£275K",
    price: "£1.4M – £1.8M",
    highlights: ["450+ business clients", "Largely fee-recurring", "Ideal for merger/acquisition"],
    ref: "CST-006",
  },
];

const industries = ["All", "Hospitality", "Manufacturing", "Healthcare", "Technology", "Logistics", "Professional Services"];
const locations = ["All", "Edinburgh", "Glasgow", "Aberdeen", "Dundee"];

export default function Listings() {
  const [industry, setIndustry] = useState("All");
  const [location, setLocation] = useState("All");

  const filtered = listings.filter(l =>
    (industry === "All" || l.industry === industry) &&
    (location === "All" || l.location === location)
  );

  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="listings" className="py-24" style={{ backgroundColor: "#080C14" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A96E" }}>Current Opportunities</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-3xl lg:text-4xl font-black text-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Businesses For Sale
            </h2>
            <p className="text-sm text-[#8892A4]">All listings are confidential. NDA required for full details.</p>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          <div className="flex flex-wrap gap-2">
            {industries.map(i => (
              <button key={i} onClick={() => setIndustry(i)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  background: industry === i ? "rgba(201,169,110,0.15)" : "rgba(20,28,46,0.8)",
                  color: industry === i ? "#C9A96E" : "#8892A4",
                  border: `1px solid ${industry === i ? "rgba(201,169,110,0.3)" : "rgba(201,169,110,0.08)"}`,
                }}>
                {i}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {locations.map(l => (
              <button key={l} onClick={() => setLocation(l)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  background: location === l ? "rgba(201,169,110,0.15)" : "rgba(20,28,46,0.8)",
                  color: location === l ? "#C9A96E" : "#8892A4",
                  border: `1px solid ${location === l ? "rgba(201,169,110,0.3)" : "rgba(201,169,110,0.08)"}`,
                }}>
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((l, i) => (
            <motion.div
              key={l.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
              style={{ background: "#0D1321", border: "1px solid rgba(201,169,110,0.12)" }}
            >
              {/* Card header */}
              <div className="p-6 border-b" style={{ borderColor: "rgba(201,169,110,0.08)" }}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(201,169,110,0.1)", color: "#C9A96E" }}>
                    {l.industry}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-[#8892A4]">
                    <Lock size={11} />
                    Confidential
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                  {l.title}
                </h3>
                <div className="flex items-center gap-1 text-sm text-[#8892A4]">
                  <MapPin size={13} />
                  {l.location}, Scotland
                </div>
              </div>

              {/* Financials */}
              <div className="grid grid-cols-3 divide-x p-4" style={{ borderColor: "rgba(201,169,110,0.08)" }}>
                <div className="px-3 text-center">
                  <div className="text-xs text-[#8892A4] mb-1">Revenue</div>
                  <div className="text-sm font-bold text-white">{l.revenue}</div>
                </div>
                <div className="px-3 text-center border-l border-r" style={{ borderColor: "rgba(201,169,110,0.08)" }}>
                  <div className="text-xs text-[#8892A4] mb-1">EBITDA</div>
                  <div className="text-sm font-bold text-white">{l.ebitda}</div>
                </div>
                <div className="px-3 text-center">
                  <div className="text-xs text-[#8892A4] mb-1">Asking Price</div>
                  <div className="text-sm font-bold" style={{ color: "#C9A96E" }}>{l.price}</div>
                </div>
              </div>

              {/* Highlights */}
              <div className="px-6 py-4 flex-1">
                <ul className="space-y-2">
                  {l.highlights.map(h => (
                    <li key={h} className="flex items-start gap-2 text-sm text-[#8892A4]">
                      <TrendingUp size={13} className="mt-0.5 flex-shrink-0" style={{ color: "#C9A96E" }} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer */}
              <div className="p-6 pt-4 border-t flex gap-3" style={{ borderColor: "rgba(201,169,110,0.08)" }}>
                <button onClick={() => go("#contact")}
                  className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #C9A96E, #D4AF37)", color: "#080C14" }}>
                  Request NDA
                </button>
                <button onClick={() => go("#contact")}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#8892A4] hover:text-white transition-colors border"
                  style={{ borderColor: "rgba(201,169,110,0.2)" }}>
                  Enquire
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-[#8892A4]">No listings match your filters.</div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-[#8892A4] mb-4">Don&apos;t see what you&apos;re looking for? We have confidential off-market opportunities.</p>
          <button onClick={() => go("#contact")}
            className="text-sm font-semibold text-[#C9A96E] hover:text-[#D4AF37] transition-colors">
            Register Your Acquisition Criteria →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
