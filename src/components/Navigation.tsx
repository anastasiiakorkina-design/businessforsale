"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Businesses For Sale", href: "#listings" },
  { label: "Our Process", href: "#process" },
  { label: "Valuation", href: "#valuation" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(8,12,20,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,169,110,0.1)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-4">
            {/* Logo */}
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2">
              <span className="text-xl font-black tracking-widest text-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                C<span style={{ color: "#C9A96E" }}>STONE</span>
              </span>
              <span className="hidden sm:block text-xs text-[#8892A4] tracking-wider uppercase font-medium border-l border-[#C9A96E]/20 pl-2 ml-1">
                Businesses For Sale Scotland
              </span>
            </button>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-8">
              {links.map(l => (
                <button key={l.href} onClick={() => go(l.href)}
                  className="text-sm text-[#8892A4] hover:text-white transition-colors duration-200 font-medium">
                  {l.label}
                </button>
              ))}
              <button onClick={() => go("#contact")}
                className="text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #C9A96E, #D4AF37)", color: "#080C14" }}>
                Free Valuation
              </button>
            </div>

            {/* Mobile toggle */}
            <button className="lg:hidden text-white p-2" onClick={() => setOpen(!open)}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 pt-20 lg:hidden"
            style={{ background: "rgba(8,12,20,0.98)" }}
          >
            <div className="flex flex-col gap-2 p-6">
              {links.map(l => (
                <button key={l.href} onClick={() => go(l.href)}
                  className="text-left text-lg font-medium text-white py-3 border-b border-[#C9A96E]/10">
                  {l.label}
                </button>
              ))}
              <button onClick={() => go("#contact")}
                className="mt-4 text-center font-semibold px-5 py-3 rounded-lg"
                style={{ background: "linear-gradient(135deg, #C9A96E, #D4AF37)", color: "#080C14" }}>
                Free Valuation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
