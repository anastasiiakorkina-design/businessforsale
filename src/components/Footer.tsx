"use client";

import { motion } from "framer-motion";
const LinkedinIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const XIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.906-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const FacebookIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const footerColumns = [
  {
    title: "Buy",
    links: [
      "Browse Listings",
      "Business Search",
      "Investment Criteria",
      "Buyer Registration",
      "Due Diligence",
    ],
  },
  {
    title: "Sell",
    links: [
      "Business Valuation",
      "Sell My Business",
      "Exit Planning",
      "Confidential Listing",
      "Succession Planning",
    ],
  },
  {
    title: "Insights",
    links: [
      "Latest Articles",
      "Market Reports",
      "Valuation Guides",
      "Industry News",
      "M&A Trends",
    ],
  },
  {
    title: "Contact",
    links: [
      "Edinburgh Office",
      "Phone Us",
      "Email Enquiry",
      "Book Consultation",
      "Network Access",
    ],
  },
];

export default function Footer() {
  return (
    <footer
      className="relative"
      style={{ backgroundColor: "#020617", borderTop: "1px solid rgba(255,255,255,0.04)" }}
    >
      {/* Gold accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{
          background: "linear-gradient(90deg, transparent, #D4AF37, transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-2 sm:col-span-3 lg:col-span-1"
          >
            <div className="flex items-center gap-1 mb-4">
              <span
                className="text-2xl font-black tracking-tight text-white"
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                CSTONE
              </span>
              <div
                className="w-2 h-2 rounded-full mb-3"
                style={{ backgroundColor: "#D4AF37" }}
              />
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#64748B" }}>
              Scotland&apos;s premier business acquisition network. Connecting ambitious buyers
              with exceptional businesses since 2010.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: LinkedinIcon, label: "LinkedIn" },
                { icon: XIcon, label: "X / Twitter" },
                { icon: FacebookIcon, label: "Facebook" },
              ].map((social) => (
                <button
                  key={social.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#94A3B8",
                  }}
                  aria-label={social.label}
                >
                  <social.icon size={14} />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Link columns */}
          {footerColumns.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i + 1) * 0.07 }}
            >
              <h4 className="font-bold text-sm text-white mb-4 tracking-wide">{col.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <button
                      className="text-sm text-left transition-colors duration-200 hover:text-white"
                      style={{ color: "#64748B" }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="py-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: "rgba(255,255,255,0.04)" }}
        >
          <p className="text-xs" style={{ color: "#475569" }}>
            © 2024 CSTONE Advisory Limited. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {["Privacy Policy", "Terms of Service", "Cookie Policy", "Regulatory Notice"].map((item) => (
              <button
                key={item}
                className="text-xs transition-colors hover:text-white"
                style={{ color: "#475569" }}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="text-xs text-center sm:text-right" style={{ color: "#334155" }}>
            Regulated by the FCA · ICAEW · RICS
          </p>
        </div>
      </div>
    </footer>
  );
}
