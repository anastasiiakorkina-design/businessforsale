"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const inputClass = `w-full h-12 px-4 rounded-lg text-sm text-white bg-[#141C2E] transition-all`;
const inputStyle = { border: "1px solid rgba(201,169,110,0.15)" };
const labelClass = "block text-xs font-semibold uppercase tracking-wider text-[#8892A4] mb-2";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", revenue: "", type: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24" style={{ backgroundColor: "#080C14" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A96E" }}>Get In Touch</p>
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Start Your Conversation
          </h2>
          <p className="text-[#8892A4] max-w-lg">
            Whether you&apos;re ready to sell, actively acquiring, or simply want to understand your options — we&apos;d love to hear from you. All enquiries are strictly confidential.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-5"
          >
            {[
              { icon: Phone, label: "Phone", value: "+44 (0)131 XXX XXXX" },
              { icon: Mail, label: "Email", value: "enquiries@cstone.co.uk" },
              { icon: MapPin, label: "Location", value: "Edinburgh, Scotland" },
              { icon: Clock, label: "Office Hours", value: "Mon–Fri 8am–7pm · Sat 9am–3pm" },
            ].map(item => (
              <div key={item.label} className="flex gap-4 p-5 rounded-xl"
                style={{ background: "#0D1321", border: "1px solid rgba(201,169,110,0.1)" }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(201,169,110,0.1)" }}>
                  <item.icon size={18} style={{ color: "#C9A96E" }} />
                </div>
                <div>
                  <div className="text-xs text-[#8892A4] mb-0.5">{item.label}</div>
                  <div className="text-sm font-medium text-white">{item.value}</div>
                </div>
              </div>
            ))}

            <div className="p-5 rounded-xl mt-4"
              style={{ background: "rgba(201,169,110,0.05)", border: "1px solid rgba(201,169,110,0.15)" }}>
              <p className="text-sm text-[#8892A4] leading-relaxed">
                <span className="text-[#C9A96E] font-semibold">Strict confidentiality guaranteed.</span>{" "}
                We never share your details or business information without your explicit consent.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 rounded-2xl"
                style={{ background: "#0D1321", border: "1px solid rgba(201,169,110,0.15)" }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                  style={{ background: "rgba(201,169,110,0.1)" }}>
                  <span className="text-2xl">✓</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Enquiry Received</h3>
                <p className="text-[#8892A4]">Thank you. A member of our team will be in touch within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 rounded-2xl space-y-5"
                style={{ background: "#0D1321", border: "1px solid rgba(201,169,110,0.12)" }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input required className={inputClass} style={inputStyle} placeholder="Your full name"
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelClass}>Company Name</label>
                    <input className={inputClass} style={inputStyle} placeholder="Your company"
                      value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Phone Number *</label>
                    <input required type="tel" className={inputClass} style={inputStyle} placeholder="+44..."
                      value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelClass}>Email Address *</label>
                    <input required type="email" className={inputClass} style={inputStyle} placeholder="your@email.com"
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Business Revenue</label>
                    <select className={inputClass} style={inputStyle}
                      value={form.revenue} onChange={e => setForm({ ...form, revenue: e.target.value })}>
                      <option value="">Select range</option>
                      {["Under £500K", "£500K – £2M", "£2M – £10M", "Over £10M"].map(v => <option key={v}>{v}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>I Am Looking To</label>
                    <select className={inputClass} style={inputStyle}
                      value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                      <option value="">Select type</option>
                      {["Sell My Business", "Buy a Business", "Get a Valuation", "Explore Options"].map(v => <option key={v}>{v}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Message</label>
                  <textarea className={`${inputClass} h-28 py-3 resize-none`} style={inputStyle}
                    placeholder="Tell us briefly about your situation..."
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                <button type="submit"
                  className="w-full py-4 rounded-lg font-semibold text-sm transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #C9A96E, #D4AF37)", color: "#080C14" }}>
                  Submit Enquiry
                </button>
                <p className="text-xs text-center text-[#8892A4]">All enquiries treated with strict confidentiality</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
