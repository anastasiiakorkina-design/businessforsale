"use client";
import { motion } from "framer-motion";
import { TrendingUp, Search, BarChart3, Users, Shield, Clock } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Sell Your Business",
    desc: "Expert guidance to maximise the value of your exit. Confidential marketing, qualified buyers, and complete deal support from valuation to completion.",
    cta: "Get a Free Valuation",
    href: "#contact",
  },
  {
    icon: Search,
    title: "Buy a Business",
    desc: "Access Scotland's most comprehensive database of verified businesses for sale. We match your criteria with the right opportunity and support your acquisition.",
    cta: "Browse Listings",
    href: "#listings",
  },
  {
    icon: BarChart3,
    title: "Business Valuations",
    desc: "Understand what your business is worth with a professional valuation report. Essential for exit planning, raising finance, or shareholder decisions.",
    cta: "Request Valuation",
    href: "#valuation",
  },
];

const reasons = [
  { icon: Shield, title: "Confidential", desc: "Your business identity is protected throughout the entire process." },
  { icon: Users, title: "Qualified Buyers", desc: "Every buyer is pre-screened and financially qualified before introductions." },
  { icon: Clock, title: "No Sale No Fee", desc: "We only charge a success fee when your deal completes." },
  { icon: TrendingUp, title: "Maximum Value", desc: "Competitive process ensures you achieve the best possible price." },
  { icon: Search, title: "Scotland-Wide", desc: "Active network across Edinburgh, Glasgow, Aberdeen, Dundee and beyond." },
  { icon: BarChart3, title: "Expert Advisory", desc: "Experienced deal team with deep sector knowledge across all industries." },
];

export default function Services() {
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="services" className="py-24" style={{ backgroundColor: "#0D1321" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A96E" }}>What We Do</p>
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Complete Business Transaction Services
          </h2>
          <p className="text-[#8892A4] max-w-xl">
            From initial valuation through to completion, CSTONE provides professional advisory services for every stage of your business transaction.
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col p-8 rounded-2xl"
              style={{ background: "#141C2E", border: "1px solid rgba(201,169,110,0.12)" }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: "rgba(201,169,110,0.1)" }}>
                <s.icon size={22} style={{ color: "#C9A96E" }} />
              </div>
              <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                {s.title}
              </h3>
              <p className="text-[#8892A4] text-sm leading-relaxed flex-1 mb-6">{s.desc}</p>
              <button onClick={() => go(s.href)}
                className="text-sm font-semibold text-[#C9A96E] hover:text-[#D4AF37] transition-colors text-left">
                {s.cta} →
              </button>
            </motion.div>
          ))}
        </div>

        {/* Why CSTONE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="text-2xl lg:text-3xl font-black text-white mb-2" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Why Choose CSTONE?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-4 p-6 rounded-xl"
              style={{ background: "rgba(20,28,46,0.6)", border: "1px solid rgba(201,169,110,0.08)" }}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(201,169,110,0.08)" }}>
                <r.icon size={18} style={{ color: "#C9A96E" }} />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm mb-1">{r.title}</h4>
                <p className="text-[#8892A4] text-sm leading-relaxed">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
