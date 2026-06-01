"use client";

import { motion } from "framer-motion";
import { Award, Clock, Users, TrendingUp, Play } from "lucide-react";

const stories = [
  {
    tag: "Hospitality",
    tagColor: "#F59E0B",
    title: "Edinburgh Hotel Sold",
    price: "£3.2M",
    excerpt:
      "From listing to completion in just 8 months, this prime Edinburgh boutique hotel attracted competitive offers from three qualified buyers. Our confidential marketing campaign delivered interest from both domestic operators and international hospitality groups.",
    stats: [
      { icon: Clock, label: "Timeline", value: "8 months" },
      { icon: Users, label: "Buyer Type", value: "PE-backed" },
      { icon: TrendingUp, label: "Premium", value: "+18% ask" },
    ],
    gradient: "from-amber-900/30 to-orange-900/20",
    border: "rgba(245, 158, 11, 0.2)",
  },
  {
    tag: "Manufacturing",
    tagColor: "#6366F1",
    title: "Glasgow Manufacturing Exit",
    price: "£6.8M",
    excerpt:
      "A strategic acquisition by a private equity group seeking Scottish manufacturing capability. Our buyer screening process identified 12 qualified candidates, with the final deal structured over a 24-month earnout arrangement maximising total consideration.",
    stats: [
      { icon: Clock, label: "Timeline", value: "11 months" },
      { icon: Users, label: "Buyer Type", value: "Private Equity" },
      { icon: TrendingUp, label: "Premium", value: "5.2x EBITDA" },
    ],
    gradient: "from-indigo-900/30 to-purple-900/20",
    border: "rgba(99, 102, 241, 0.2)",
  },
  {
    tag: "Technology",
    tagColor: "#64748B",
    title: "Technology Platform Acquisition",
    price: "£2.1M",
    excerpt:
      "A fast-growing Edinburgh SaaS business was acquired by a strategic buyer seeking to expand their product suite into the Scottish market. CSTONE facilitated a smooth process with a share-for-share element that rewarded the founder with upside in the combined entity.",
    stats: [
      { icon: Clock, label: "Timeline", value: "6 months" },
      { icon: Users, label: "Buyer Type", value: "Strategic" },
      { icon: TrendingUp, label: "Multiple", value: "7.2x EBITDA" },
    ],
    gradient: "from-slate-900/30 to-slate-800/20",
    border: "rgba(100, 116, 139, 0.2)",
  },
];

export default function SuccessStories() {
  return (
    <section
      id="stories"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ backgroundColor: "#020617" }}
    >
      <div
        className="absolute right-0 top-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(212,175,55,0.3), transparent)",
          transform: "translate(40%, -40%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Award size={20} style={{ color: "#D4AF37" }} />
              <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: "#D4AF37" }}>
                Case Studies
              </span>
            </div>
            <h2
              className="text-3xl lg:text-5xl font-bold"
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
            >
              Success{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Stories
              </span>
            </h2>
          </div>
          <p className="text-base max-w-md" style={{ color: "#94A3B8" }}>
            Real transactions. Real results. Explore how CSTONE has helped business owners across
            Scotland achieve their exit goals.
          </p>
        </motion.div>

        {/* Case study cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {stories.map((story, i) => (
            <motion.div
              key={story.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group rounded-2xl p-7 flex flex-col gap-5 transition-all duration-300 cursor-pointer bg-gradient-to-br ${story.gradient}`}
              style={{ border: `1px solid ${story.border}` }}
              whileHover={{ scale: 1.02, boxShadow: `0 20px 60px ${story.border}` }}
            >
              {/* Tag + price */}
              <div className="flex items-center justify-between">
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{
                    background: `${story.tagColor}20`,
                    color: story.tagColor,
                    border: `1px solid ${story.tagColor}30`,
                  }}
                >
                  {story.tag}
                </span>
                <span
                  className="text-2xl font-black"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    fontFamily: "'Inter Tight', sans-serif",
                  }}
                >
                  {story.price}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white leading-tight">{story.title}</h3>

              {/* Excerpt */}
              <p className="text-sm leading-relaxed flex-1" style={{ color: "#94A3B8" }}>
                {story.excerpt}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                {story.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <stat.icon size={12} className="mx-auto mb-1" style={{ color: story.tagColor }} />
                    <div className="text-xs font-bold text-white">{stat.value}</div>
                    <div className="text-xs" style={{ color: "#64748B" }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Link */}
              <button
                className="text-sm font-medium transition-colors text-left"
                style={{ color: story.tagColor }}
              >
                Read Full Case Study →
              </button>
            </motion.div>
          ))}
        </div>

        {/* Video CTA section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-center gap-8"
          style={{
            background: "linear-gradient(135deg, rgba(201,169,110,0.06), rgba(13,19,33,0.8))",
            border: "1px solid rgba(201,169,110,0.15)",
          }}
        >
          {/* Play button */}
          <div className="flex-shrink-0">
            <button
              className="w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                boxShadow: "0 0 40px rgba(201,169,110,0.4)",
              }}
            >
              <Play size={28} style={{ color: "#fff", marginLeft: "4px" }} fill="white" />
            </button>
          </div>
          <div>
            <h3
              className="text-2xl font-bold mb-2 text-white"
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
            >
              Watch Our Clients&apos; Stories
            </h3>
            <p className="text-base mb-4" style={{ color: "#94A3B8" }}>
              Hear directly from business owners who achieved exceptional exits through CSTONE.
              Real stories, real results, from Scotland&apos;s most successful M&amp;A platform.
            </p>
            <div
              className="w-full max-w-lg aspect-video rounded-xl flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="text-center" style={{ color: "#475569" }}>
                <Play size={32} className="mx-auto mb-2" />
                <p className="text-xs">Client Testimonial Video</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
