"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Buy", href: "#buy" },
  { label: "Sell", href: "#sell" },
  { label: "Valuation", href: "#valuation" },
  { label: "Industries", href: "#industries" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          backgroundColor: scrolled ? "rgba(2, 6, 23, 0.9)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1 group"
            >
              <span
                className="text-2xl font-black tracking-tight text-white"
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                CSTONE
              </span>
              <div
                className="w-2 h-2 rounded-full mb-3 group-hover:scale-125 transition-transform"
                style={{ backgroundColor: "#D4AF37" }}
              />
            </button>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm font-medium transition-colors duration-200 hover:text-white"
                  style={{ color: "#94A3B8" }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => handleNavClick("#listings")}
                className="text-sm font-medium transition-colors"
                style={{ color: "#94A3B8" }}
              >
                Browse Listings
              </button>
              <button
                onClick={() => handleNavClick("#sell")}
                className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #2563EB, #00E5FF)",
                  boxShadow: "0 0 20px rgba(37,99,235,0.3)",
                }}
              >
                List Your Business
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg"
              style={{ color: "#94A3B8" }}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ backgroundColor: "rgba(2,6,23,0.98)", backdropFilter: "blur(20px)", paddingTop: "70px" }}
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-xl font-medium py-3 border-b transition-colors hover:text-white"
                  style={{ color: "#94A3B8", borderColor: "rgba(255,255,255,0.06)" }}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick("#sell")}
                className="mt-4 w-full py-3 rounded-xl text-white font-semibold"
                style={{ background: "linear-gradient(135deg, #2563EB, #00E5FF)" }}
              >
                List Your Business
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
