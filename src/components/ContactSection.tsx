"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Shield, ArrowRight, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+44 (0)131 XXX XXXX",
    sub: "Mon–Fri 8am–7pm",
    color: "#C9A96E",
  },
  {
    icon: Mail,
    label: "Email",
    value: "enquiries@cstone.co.uk",
    sub: "Typically respond same day",
    color: "#E8D5B0",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Edinburgh, Scotland",
    sub: "Meeting by appointment",
    color: "#10B981",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri: 8am–7pm",
    sub: "Sat: 9am–3pm",
    color: "#D4AF37",
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    phone: "",
    email: "",
    revenue: "",
    transactionType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-sm text-white transition-all";
  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    fontFamily: "'Inter', sans-serif",
    color: "#fff",
  };

  return (
    <section
      id="contact"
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
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,169,110,0.2), transparent)",
          transform: "translate(-40%, 40%)",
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
            Get In Touch
          </div>
          <h2
            className="text-3xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Inter Tight', sans-serif" }}
          >
            Begin Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Advisory Journey
            </span>
          </h2>
          <p className="text-lg" style={{ color: "#94A3B8" }}>
            Speak with Scotland&apos;s leading business acquisition specialists
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Contact cards */}
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-start gap-4 p-4 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${info.color}15`,
                    border: `1px solid ${info.color}25`,
                  }}
                >
                  <info.icon size={16} style={{ color: info.color }} />
                </div>
                <div>
                  <div className="text-xs mb-0.5" style={{ color: "#64748B" }}>{info.label}</div>
                  <div className="text-sm font-semibold text-white">{info.value}</div>
                  <div className="text-xs" style={{ color: "#64748B" }}>{info.sub}</div>
                </div>
              </motion.div>
            ))}

            {/* Advisory team blurb */}
            <div
              className="rounded-2xl p-5"
              style={{
                background: "rgba(201,169,110,0.04)",
                border: "1px solid rgba(201,169,110,0.15)",
              }}
            >
              <h4 className="font-bold text-white mb-2 text-sm">Our Advisory Team</h4>
              <p className="text-xs leading-relaxed" style={{ color: "#94A3B8" }}>
                CSTONE&apos;s advisors have decades of combined experience in Scottish M&amp;A,
                corporate finance, and business brokerage. Each client receives a dedicated senior
                advisor with sector expertise relevant to their industry.
              </p>
            </div>

            {/* Confidentiality badge */}
            <div
              className="flex items-center gap-3 p-4 rounded-2xl"
              style={{
                background: "rgba(16,185,129,0.05)",
                border: "1px solid rgba(16,185,129,0.2)",
              }}
            >
              <Shield size={20} style={{ color: "#10B981" }} />
              <div>
                <div className="text-sm font-bold" style={{ color: "#10B981" }}>
                  Confidentiality Guaranteed
                </div>
                <div className="text-xs" style={{ color: "#64748B" }}>
                  All enquiries are treated with strict confidentiality
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div
              className="rounded-2xl p-8"
              style={{
                background: "rgba(15,23,42,0.8)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)" }}
                  >
                    <CheckCircle size={28} style={{ color: "#10B981" }} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Enquiry Submitted</h3>
                  <p style={{ color: "#94A3B8" }}>
                    Thank you. A senior advisor will be in touch within 2 business hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "#94A3B8" }}>
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="John Smith"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "#94A3B8" }}>
                        Company Name
                      </label>
                      <input
                        type="text"
                        placeholder="Your Business Ltd"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "#94A3B8" }}>
                        Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+44 7XXX XXXXXX"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "#94A3B8" }}>
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="john@business.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "#94A3B8" }}>
                      Annual Business Revenue
                    </label>
                    <select
                      value={form.revenue}
                      onChange={(e) => setForm({ ...form, revenue: e.target.value })}
                      className={inputClass}
                      style={{ ...inputStyle, paddingRight: "2.5rem" }}
                    >
                      <option value="" style={{ background: "#0F172A" }}>Select revenue range</option>
                      {["Under £500K", "£500K – £2M", "£2M – £10M", "£10M+"].map((r) => (
                        <option key={r} value={r} style={{ background: "#0F172A" }}>{r}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "#94A3B8" }}>
                      Transaction Type *
                    </label>
                    <select
                      required
                      value={form.transactionType}
                      onChange={(e) => setForm({ ...form, transactionType: e.target.value })}
                      className={inputClass}
                      style={{ ...inputStyle, paddingRight: "2.5rem" }}
                    >
                      <option value="" style={{ background: "#0F172A" }}>Select transaction type</option>
                      {["Selling a Business", "Buying a Business", "Valuation", "Investment", "Other"].map((t) => (
                        <option key={t} value={t} style={{ background: "#0F172A" }}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "#94A3B8" }}>
                      Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your business or acquisition goals..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={inputClass}
                      style={{ ...inputStyle, resize: "none" }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl"
                    style={{
                      background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                      boxShadow: "0 0 30px rgba(201,169,110,0.3)",
                      color: "#080C14",
                    }}
                  >
                    Submit Enquiry
                    <ArrowRight size={16} />
                  </button>

                  <p className="text-center text-xs" style={{ color: "#475569" }}>
                    All enquiries are treated with strict confidentiality
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
