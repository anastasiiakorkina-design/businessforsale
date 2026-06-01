"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, TrendingUp, CheckCircle, FileText, Eye, ChevronRight } from "lucide-react";

const listings = [
  {
    id: 1,
    name: "Premium Hotel & Events Venue",
    confidential: false,
    industry: "Hospitality",
    industryColor: "#F59E0B",
    location: "Edinburgh",
    revenue: "£2.1M",
    ebitda: "£420K",
    priceRange: "£3.2M – £3.8M",
    highlights: [
      "Grade A listed Georgian property in prime city centre location",
      "Strong forward bookings with corporate & wedding clientele",
      "Planning permission for 12-bedroom boutique hotel extension",
    ],
    badge: "PRIME ASSET",
    badgeColor: "#F59E0B",
  },
  {
    id: 2,
    name: "Industrial Manufacturing Co.",
    confidential: true,
    industry: "Manufacturing",
    industryColor: "#6366F1",
    location: "Glasgow",
    revenue: "£4.8M",
    ebitda: "£960K",
    priceRange: "£6M – £7.5M",
    highlights: [
      "ISO 9001 certified with 15+ years blue-chip customer relationships",
      "Proprietary manufacturing process with patent protection",
      "Fully equipped 28,000 sq ft freehold facility included",
    ],
    badge: "CONFIDENTIAL",
    badgeColor: "#6366F1",
  },
  {
    id: 3,
    name: "Healthcare Services Group",
    confidential: false,
    industry: "Healthcare",
    industryColor: "#10B981",
    location: "Aberdeen",
    revenue: "£1.8M",
    ebitda: "£380K",
    priceRange: "£2.4M – £3M",
    highlights: [
      "CQC registered with excellent inspection record",
      "Recurring revenue from NHS & private contracts",
      "Experienced clinical management team in place",
    ],
    badge: "HIGH DEMAND",
    badgeColor: "#10B981",
  },
  {
    id: 4,
    name: "Technology SaaS Platform",
    confidential: false,
    industry: "Technology",
    industryColor: "#64748B",
    location: "Edinburgh",
    revenue: "£890K",
    ebitda: "£312K",
    priceRange: "£1.8M – £2.4M",
    highlights: [
      "850+ enterprise subscribers with 94% annual retention rate",
      "Fully automated SaaS with minimal operational overhead",
      "Strategic acquisition target for multiple software groups",
    ],
    badge: "TECH",
    badgeColor: "#64748B",
  },
  {
    id: 5,
    name: "Logistics & Distribution",
    confidential: true,
    industry: "Logistics",
    industryColor: "#EF4444",
    location: "Dundee",
    revenue: "£3.2M",
    ebitda: "£640K",
    priceRange: "£4.2M – £5M",
    highlights: [
      "Long-term distribution contracts with major retailers",
      "Modern fleet of 22 vehicles; depot with 5 years remaining lease",
      "Strong management team capable of running post-acquisition",
    ],
    badge: "CONFIDENTIAL",
    badgeColor: "#EF4444",
  },
  {
    id: 6,
    name: "Professional Services Firm",
    confidential: false,
    industry: "Prof. Services",
    industryColor: "#8B5CF6",
    location: "Glasgow",
    revenue: "£1.1M",
    ebitda: "£275K",
    priceRange: "£1.4M – £1.8M",
    highlights: [
      "Established 22-year practice with loyal institutional client base",
      "Chartered professional staff with strong succession capability",
      "Diversified revenue across 4 service lines reducing risk",
    ],
    badge: "ESTABLISHED",
    badgeColor: "#8B5CF6",
  },
];

const industries = ["All Industries", "Hospitality", "Manufacturing", "Healthcare", "Technology", "Logistics", "Prof. Services"];
const locations = ["All Locations", "Edinburgh", "Glasgow", "Aberdeen", "Dundee", "Inverness", "Perth"];
const priceRanges = ["All Prices", "Under £2M", "£2M–£5M", "£5M–£10M", "£10M+"];

export default function FeaturedListings() {
  const [industryFilter, setIndustryFilter] = useState("All Industries");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [priceFilter, setPriceFilter] = useState("All Prices");

  const filtered = listings.filter((l) => {
    const matchIndustry = industryFilter === "All Industries" || l.industry === industryFilter;
    const matchLocation = locationFilter === "All Locations" || l.location === locationFilter;
    const matchPrice = priceFilter === "All Prices" || (() => {
      const price = parseFloat(l.priceRange.replace(/[^0-9.]/g, ""));
      if (priceFilter === "Under £2M") return price < 2;
      if (priceFilter === "£2M–£5M") return price >= 2 && price <= 5;
      if (priceFilter === "£5M–£10M") return price > 5 && price <= 10;
      if (priceFilter === "£10M+") return price > 10;
      return true;
    })();
    return matchIndustry && matchLocation && matchPrice;
  });

  const SelectFilter = ({
    value,
    onChange,
    options,
  }: {
    value: string;
    onChange: (v: string) => void;
    options: string[];
  }) => (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none pr-8"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        color: value !== options[0] ? "#fff" : "#94A3B8",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {options.map((o) => (
        <option key={o} value={o} style={{ background: "#0F172A" }}>
          {o}
        </option>
      ))}
    </select>
  );

  return (
    <section
      id="listings"
      className="py-24 lg:py-32 relative"
      style={{ backgroundColor: "#080C14" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6"
        >
          <div>
            <div className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A96E" }}>
              Acquisition Marketplace
            </div>
            <h2
              className="text-3xl lg:text-5xl font-bold"
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
            >
              Featured Acquisition
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Opportunities
              </span>
            </h2>
          </div>
          <button
            className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
            style={{ color: "#C9A96E" }}
          >
            View All Listings <ChevronRight size={14} />
          </button>
        </motion.div>

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-3 mb-10 p-4 rounded-2xl"
          style={{
            background: "rgba(15,23,42,0.8)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div
            className="text-xs font-semibold tracking-widest uppercase flex items-center mr-2"
            style={{ color: "#64748B" }}
          >
            FILTER:
          </div>
          <SelectFilter value={industryFilter} onChange={setIndustryFilter} options={industries} />
          <SelectFilter value={locationFilter} onChange={setLocationFilter} options={locations} />
          <SelectFilter value={priceFilter} onChange={setPriceFilter} options={priceRanges} />
          {(industryFilter !== industries[0] || locationFilter !== locations[0] || priceFilter !== priceRanges[0]) && (
            <button
              onClick={() => {
                setIndustryFilter(industries[0]);
                setLocationFilter(locations[0]);
                setPriceFilter(priceRanges[0]);
              }}
              className="px-3 py-2 rounded-lg text-xs font-medium transition-colors"
              style={{ color: "#EF4444", border: "1px solid rgba(239,68,68,0.2)" }}
            >
              Clear Filters
            </button>
          )}
          <div className="ml-auto text-xs flex items-center" style={{ color: "#64748B" }}>
            {filtered.length} of {listings.length} listings
          </div>
        </motion.div>

        {/* Listings grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((listing, i) => (
              <motion.div
                key={listing.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="group relative rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 cursor-pointer"
                style={{
                  background: "rgba(15,23,42,0.8)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
                whileHover={{
                  borderColor: "rgba(201,169,110,0.4)",
                  scale: 1.01,
                  boxShadow: "0 0 40px rgba(201,169,110,0.08)",
                }}
              >
                {/* Top row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded"
                        style={{
                          background: `${listing.badgeColor}18`,
                          color: listing.badgeColor,
                          border: `1px solid ${listing.badgeColor}30`,
                        }}
                      >
                        {listing.badge}
                      </span>
                      <span className="flex items-center gap-1 text-xs" style={{ color: "#64748B" }}>
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: listing.industryColor }}
                        />
                        {listing.industry}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-white leading-tight">{listing.name}</h3>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-1.5 text-sm" style={{ color: "#94A3B8" }}>
                  <MapPin size={13} style={{ color: "#C9A96E" }} />
                  {listing.location}, Scotland
                </div>

                {/* Financials */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Revenue", value: listing.revenue },
                    { label: "EBITDA", value: listing.ebitda },
                    { label: "Asking Price", value: listing.priceRange },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl p-3"
                      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.04)" }}
                    >
                      <div className="text-xs mb-1" style={{ color: "#64748B" }}>
                        {item.label}
                      </div>
                      <div
                        className="text-sm font-bold"
                        style={
                          item.label === "Asking Price"
                            ? {
                                background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                              }
                            : { color: "#fff" }
                        }
                      >
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <div className="flex flex-col gap-2">
                  {listing.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs" style={{ color: "#94A3B8" }}>
                      <CheckCircle size={12} className="mt-0.5 flex-shrink-0" style={{ color: "#10B981" }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }} />

                {/* CTA buttons */}
                <div className="flex gap-3">
                  <button
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105"
                    style={{
                      background: "rgba(201,169,110,0.08)",
                      border: "1px solid rgba(201,169,110,0.25)",
                      color: "#C9A96E",
                    }}
                  >
                    <FileText size={13} />
                    Request NDA
                  </button>
                  <button
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                      color: "#080C14",
                    }}
                  >
                    <Eye size={13} />
                    View Details
                  </button>
                </div>

                {/* Trend indicator */}
                <div className="flex items-center gap-1.5 text-xs" style={{ color: "#64748B" }}>
                  <TrendingUp size={11} style={{ color: "#10B981" }} />
                  High buyer interest · Updated recently
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20" style={{ color: "#94A3B8" }}>
            <p className="text-lg mb-2">No listings match your filters</p>
            <button
              onClick={() => {
                setIndustryFilter(industries[0]);
                setLocationFilter(locations[0]);
                setPriceFilter(priceRanges[0]);
              }}
              className="text-sm"
              style={{ color: "#C9A96E" }}
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <button
            className="px-8 py-4 rounded-xl text-white font-bold transition-all duration-200 hover:scale-105"
            style={{
              background: "rgba(201,169,110,0.08)",
              border: "1px solid rgba(201,169,110,0.25)",
            }}
          >
            View All 500+ Listings
          </button>
        </motion.div>
      </div>
    </section>
  );
}
