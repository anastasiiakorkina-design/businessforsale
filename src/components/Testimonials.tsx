"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "CSTONE delivered an exceptional exit for our family business. The process was professional, completely confidential, and achieved a sale price that exceeded our expectations.",
    name: "James Morrison",
    role: "Former Owner, Hospitality Group",
    location: "Edinburgh",
    deal: "£3.8M Sale",
    initials: "JM",
  },
  {
    quote: "Found the perfect acquisition through CSTONE's network. Their due diligence support and negotiation expertise was invaluable — we wouldn't have done this without them.",
    name: "Sarah Kelman",
    role: "Acquisition Entrepreneur",
    location: "Glasgow",
    deal: "£2.2M Acquisition",
    initials: "SK",
  },
  {
    quote: "Our manufacturing business sold within 7 months at a significant premium to our initial valuation. The buyer quality was exceptional — clearly a well-managed network.",
    name: "Robert Thomson",
    role: "Retiring Business Owner",
    location: "Aberdeen",
    deal: "£5.4M Exit",
    initials: "RT",
  },
  {
    quote: "The CSTONE team were transparent throughout. No hard sell, just honest advice. They found a buyer who was the right cultural fit for our team.",
    name: "Linda Fraser",
    role: "Co-founder, Tech Company",
    location: "Edinburgh",
    deal: "£1.8M Sale",
    initials: "LF",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[active];

  return (
    <section className="py-24" style={{ backgroundColor: "#0D1321" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A96E" }}>Client Stories</p>
          <h2 className="text-3xl lg:text-4xl font-black text-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          {/* Main testimonial */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="p-8 rounded-2xl"
                style={{ background: "#141C2E", border: "1px solid rgba(201,169,110,0.15)" }}
              >
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#D4AF37" style={{ color: "#D4AF37" }} />)}
                </div>
                <blockquote className="text-lg text-white leading-relaxed mb-6 font-light">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{ background: "rgba(201,169,110,0.15)", color: "#C9A96E" }}>
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{t.name}</div>
                      <div className="text-xs text-[#8892A4]">{t.role}, {t.location}</div>
                    </div>
                  </div>
                  <div className="text-sm font-bold" style={{ color: "#C9A96E" }}>{t.deal}</div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div className="flex gap-2 mt-4">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setActive(i)}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{ width: i === active ? 24 : 8, background: i === active ? "#C9A96E" : "rgba(201,169,110,0.2)" }} />
              ))}
            </div>
          </div>

          {/* Side cards */}
          <div className="lg:col-span-2 space-y-4">
            {testimonials.filter((_, i) => i !== active).slice(0, 2).map((t2, i) => (
              <button key={i} onClick={() => setActive(testimonials.indexOf(t2))}
                className="w-full text-left p-5 rounded-xl transition-all hover:border-[#C9A96E]/30"
                style={{ background: "rgba(20,28,46,0.6)", border: "1px solid rgba(201,169,110,0.08)" }}>
                <p className="text-sm text-[#8892A4] line-clamp-2 mb-2">&ldquo;{t2.quote}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{t2.name}</span>
                  <span className="text-xs" style={{ color: "#C9A96E" }}>{t2.deal}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
