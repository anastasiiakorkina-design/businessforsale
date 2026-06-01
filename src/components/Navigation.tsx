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
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveLink(href);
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
          backgroundColor: scrolled ? "rgba(8,12,20,0.92)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(201,169,110,0.08)" : "none",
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
                className="text-2xl lg:text-3xl font-black tracking-widest text-white"
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                CSTONE
              </span>
              <div
                className="w-2 h-2 rounded-full mb-4 group-hover:scale-125 transition-transform"
                style={{ backgroundColor: "#C9A96E" }}
              />
            </button>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="relative text-sm font-medium transition-colors duration-200 hover:text-white pb-1"
                  style={{ color: activeLink === link.href ? "#C9A96E" : "#8892A4" }}
                >
                  {link.label}
                  {activeLink === link.href && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-px"
                      style={{ background: "linear-gradient(90deg, #C9A96E, #D4AF37)" }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => handleNavClick("#listings")}
                className="text-sm font-medium transition-colors hover:text-white"
                style={{ color: "#8892A4" }}
              >
                Browse Listings
              </button>
              <button
                onClick={() => handleNavClick("#sell")}
                className="px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                  color: "#080C14",
                  boxShadow: "0 0 20px rgba(201,169,110,0.25)",
                }}
              >
                List Your Business
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg"
              style={{ color: "#8892A4" }}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu — full screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col"
            style={{ backgroundColor: "rgba(8,12,20,0.98)", backdropFilter: "blur(24px)" }}
          >
            {/* Close button */}
            <div className="flex justify-end p-6">
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg"
                style={{ color: "#8892A4" }}
              >
                <X size={24} />
              </button>
            </div>

            {/* Nav links */}
            <div className="flex-1 flex flex-col justify-center px-8 gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-3xl font-bold py-4 border-b transition-colors hover:text-white"
                  style={{ color: "#8892A4", borderColor: "rgba(201,169,110,0.08)" }}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>

            <div className="p-8">
              <button
                onClick={() => handleNavClick("#sell")}
                className="w-full py-4 rounded-xl font-bold text-base"
                style={{
                  background: "linear-gradient(135deg, #C9A96E, #D4AF37)",
                  color: "#080C14",
                }}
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
