"use client";

import { motion } from "framer-motion";
import { Clock, ArrowRight, BookOpen } from "lucide-react";

const featuredArticle = {
  category: "Market Report",
  categoryColor: "#D4AF37",
  title: "Scotland Business M&A Report 2024",
  excerpt:
    "Our comprehensive annual report covers deal volumes, sector multiples, buyer activity, and emerging trends shaping Scotland's M&A landscape. Includes exclusive data from 340+ completed transactions.",
  author: "CSTONE Research Team",
  date: "December 2024",
  readTime: "12 min read",
  bgGradient: "from-amber-900/20 to-yellow-900/10",
  border: "rgba(212, 175, 55, 0.2)",
};

const sideArticles = [
  {
    category: "Valuation",
    categoryColor: "#C9A96E",
    title: "How To Value Your Business in 2024",
    excerpt: "EBITDA multiples, revenue multiples, and the factors that move the needle in today's market.",
    readTime: "8 min read",
  },
  {
    category: "Strategy",
    categoryColor: "#10B981",
    title: "Top Industries For Acquisition in Scotland",
    excerpt: "Technology, healthcare and hospitality continue to dominate deal flow with premium valuations.",
    readTime: "6 min read",
  },
  {
    category: "Exit Planning",
    categoryColor: "#A78BFA",
    title: "Exit Planning: The Complete Guide",
    excerpt: "A step-by-step roadmap for preparing your business for a successful and profitable exit.",
    readTime: "15 min read",
  },
];

const bottomArticles = [
  {
    category: "Finance",
    categoryColor: "#E8D5B0",
    title: "Understanding Earnouts in Business Sales",
    excerpt: "How deferred consideration structures can maximise total deal value for sellers.",
    date: "Nov 2024",
    readTime: "5 min",
  },
  {
    category: "Due Diligence",
    categoryColor: "#EF4444",
    title: "What Buyers Really Look For",
    excerpt: "The 12 due diligence red flags that kill deals and how to avoid them.",
    date: "Oct 2024",
    readTime: "7 min",
  },
  {
    category: "Tax",
    categoryColor: "#F59E0B",
    title: "BADR & Business Sale Tax Planning",
    excerpt: "How Business Asset Disposal Relief can reduce your CGT liability on exit.",
    date: "Oct 2024",
    readTime: "9 min",
  },
];

export default function InsightsHub() {
  return (
    <section
      id="insights"
      className="py-24 lg:py-32 relative"
      style={{ backgroundColor: "#020617" }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(201, 169, 110, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 169, 110, 0.02) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-4"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BookOpen size={16} style={{ color: "#C9A96E" }} />
              <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: "#C9A96E" }}>
                Editorial
              </span>
            </div>
            <h2
              className="text-3xl lg:text-5xl font-bold"
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
            >
              Business{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Insights Hub
              </span>
            </h2>
          </div>
          <button
            className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
            style={{ color: "#C9A96E" }}
          >
            View All Insights <ArrowRight size={14} />
          </button>
        </motion.div>

        {/* Featured + side articles */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Featured article — span 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-2 group rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 bg-gradient-to-br ${featuredArticle.bgGradient}`}
            style={{ border: `1px solid ${featuredArticle.border}` }}
            whileHover={{ scale: 1.01, boxShadow: `0 20px 60px ${featuredArticle.border}` }}
          >
            {/* Image placeholder */}
            <div
              className="w-full h-48 flex items-center justify-center relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(212,175,55,0.1), rgba(15,23,42,0.8))",
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `linear-gradient(rgba(212,175,55,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.05) 1px, transparent 1px)`,
                  backgroundSize: "30px 30px",
                }}
              />
              <div className="text-center relative z-10">
                <div
                  className="text-4xl font-black mb-1"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    fontFamily: "'Inter Tight', sans-serif",
                  }}
                >
                  M&A Report
                </div>
                <div className="text-sm" style={{ color: "#94A3B8" }}>Scotland 2024</div>
              </div>
            </div>

            <div className="p-7">
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{
                    background: `${featuredArticle.categoryColor}20`,
                    color: featuredArticle.categoryColor,
                    border: `1px solid ${featuredArticle.categoryColor}30`,
                  }}
                >
                  {featuredArticle.category}
                </span>
                <span className="text-xs flex items-center gap-1" style={{ color: "#64748B" }}>
                  <Clock size={10} />
                  {featuredArticle.readTime}
                </span>
              </div>
              <h3
                className="text-2xl font-bold mb-3 text-white leading-tight"
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                {featuredArticle.title}
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "#94A3B8" }}>
                {featuredArticle.excerpt}
              </p>
              <div className="flex items-center justify-between text-xs" style={{ color: "#64748B" }}>
                <span>{featuredArticle.author}</span>
                <span>{featuredArticle.date}</span>
              </div>
            </div>
          </motion.div>

          {/* Side articles */}
          <div className="flex flex-col gap-4">
            {sideArticles.map((article, i) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group flex-1 rounded-2xl p-5 cursor-pointer transition-all duration-300"
                style={{
                  background: "rgba(15,23,42,0.8)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
                whileHover={{
                  borderColor: `${article.categoryColor}30`,
                  background: `${article.categoryColor}05`,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: `${article.categoryColor}15`,
                      color: article.categoryColor,
                    }}
                  >
                    {article.category}
                  </span>
                  <span className="text-xs flex items-center gap-1" style={{ color: "#475569" }}>
                    <Clock size={9} />
                    {article.readTime}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-white mb-2 leading-tight group-hover:text-white">
                  {article.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "#64748B" }}>
                  {article.excerpt}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {bottomArticles.map((article, i) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group rounded-2xl p-5 cursor-pointer transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              whileHover={{ borderColor: `${article.categoryColor}30` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    background: `${article.categoryColor}15`,
                    color: article.categoryColor,
                  }}
                >
                  {article.category}
                </span>
                <span className="text-xs" style={{ color: "#475569" }}>{article.date}</span>
              </div>
              <h3 className="font-bold text-sm text-white mb-2 leading-tight">{article.title}</h3>
              <p className="text-xs leading-relaxed mb-3" style={{ color: "#64748B" }}>
                {article.excerpt}
              </p>
              <div className="flex items-center gap-1 text-xs" style={{ color: article.categoryColor }}>
                <Clock size={9} />
                {article.readTime} read
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
