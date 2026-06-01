"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "CSTONE delivered an exceptional exit for our hotel group. Professional, discreet, and maximised our value beyond our expectations. They handled every detail and kept us informed throughout.",
    name: "James M.",
    title: "Hospitality Business Owner",
    location: "Edinburgh",
    deal: "Sale: £3.8M",
    initials: "JM",
    color: "#F59E0B",
  },
  {
    quote:
      "Found the perfect acquisition target through CSTONE's network. The due diligence support was invaluable — they helped us identify issues early and negotiate a better deal structure.",
    name: "Sarah K.",
    title: "Acquisition Entrepreneur",
    location: "Glasgow",
    deal: "Acquisition: £2.2M",
    initials: "SK",
    color: "#C9A96E",
  },
  {
    quote:
      "Our manufacturing business sold within 6 months at a premium to our expectations. CSTONE found a buyer we would never have identified ourselves — a perfect strategic fit.",
    name: "Robert T.",
    title: "Manufacturing Director",
    location: "Aberdeen",
    deal: "Exit: £5.4M",
    initials: "RT",
    color: "#10B981",
  },
  {
    quote:
      "The valuation report alone was worth its weight in gold. It completely changed our exit strategy and added nearly £600K to our final sale price by timing the market correctly.",
    name: "Linda F.",
    title: "Tech Founder",
    location: "Edinburgh",
    deal: "Valuation: £1.8M",
    initials: "LF",
    color: "#A78BFA",
  },
  {
    quote:
      "CSTONE connected us with a strategic buyer we would never have found ourselves. The confidential process meant our staff, customers and competitors never knew we were selling.",
    name: "David H.",
    title: "Logistics Business Owner",
    location: "Dundee",
    deal: "Sale: £4.1M",
    initials: "DH",
    color: "#E8D5B0",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (idx: number) => {
    setDirection(idx > active ? 1 : -1);
    setActive(idx);
  };

  const prev = () => {
    setDirection(-1);
    setActive((p) => (p - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setDirection(1);
    setActive((p) => (p + 1) % testimonials.length);
  };

  const t = testimonials[active];

  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ backgroundColor: "#0F172A" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(201,169,110,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#E8D5B0" }}>
            Client Reviews
          </div>
          <h2
            className="text-3xl lg:text-5xl font-bold"
            style={{ fontFamily: "'Inter Tight', sans-serif" }}
          >
            What Our{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Clients Say
            </span>
          </h2>
        </motion.div>

        {/* Main testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="rounded-3xl p-8 lg:p-12 relative"
              style={{
                background: `linear-gradient(135deg, ${t.color}06, rgba(15,23,42,0.9))`,
                border: `1px solid ${t.color}20`,
              }}
            >
              {/* Quote icon */}
              <Quote
                size={40}
                className="absolute top-8 right-8 opacity-10"
                style={{ color: t.color }}
              />

              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#D4AF37" style={{ color: "#D4AF37" }} />
                ))}
                <span className="text-xs ml-2 font-medium" style={{ color: "#94A3B8" }}>5.0 / 5.0</span>
              </div>

              {/* Quote */}
              <blockquote
                className="text-xl lg:text-2xl font-medium leading-relaxed mb-8 text-white"
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author row */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${t.color}, ${t.color}80)`,
                    color: "#fff",
                  }}
                >
                  {t.initials}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-white">{t.name}</div>
                  <div className="text-sm" style={{ color: "#94A3B8" }}>
                    {t.title}, {t.location}
                  </div>
                </div>
                <div
                  className="text-sm font-bold px-3 py-1.5 rounded-xl"
                  style={{
                    background: `${t.color}15`,
                    color: t.color,
                    border: `1px solid ${t.color}25`,
                  }}
                >
                  {t.deal}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#94A3B8",
            }}
          >
            <ChevronLeft size={16} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === active ? "28px" : "8px",
                  height: "8px",
                  background:
                    i === active
                      ? `linear-gradient(90deg, ${testimonials[active].color}, ${testimonials[active].color}80)`
                      : "rgba(255,255,255,0.15)",
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#94A3B8",
            }}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Mini testimonial cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-12">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="rounded-xl p-3 text-left transition-all duration-300"
              style={{
                background: i === active ? `${t.color}10` : "rgba(255,255,255,0.02)",
                border: i === active ? `1px solid ${t.color}30` : "1px solid rgba(255,255,255,0.04)",
                transform: i === active ? "scale(1.02)" : "scale(1)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: `${t.color}30`, color: t.color }}
                >
                  {t.initials}
                </div>
                <div className="text-xs font-medium truncate text-white">{t.name}</div>
              </div>
              <div className="text-xs" style={{ color: t.color }}>{t.deal}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
