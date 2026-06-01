"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ backgroundColor: "#020617" }}
        >
          {/* Background grid */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `linear-gradient(rgba(201, 169, 110, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 169, 110, 0.06) 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />

          {/* Radial glow */}
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at center, rgba(201, 169, 110, 0.05) 0%, transparent 70%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-6"
            >
              <div className="flex items-center gap-2">
                <div
                  className="text-6xl font-black tracking-tight"
                  style={{ fontFamily: "'Inter Tight', sans-serif" }}
                >
                  <span className="text-white">C</span>
                  <span className="text-white">S</span>
                  <span className="text-white">T</span>
                  <span className="text-white">O</span>
                  <span className="text-white">N</span>
                  <span className="text-white">E</span>
                  <span
                    style={{
                      color: "#D4AF37",
                      display: "inline-block",
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor: "#D4AF37",
                      verticalAlign: "super",
                      fontSize: "12px",
                      marginLeft: "2px",
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Shimmer effect on logo text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-12 text-center"
            >
              <p
                className="text-sm font-medium tracking-[0.3em] uppercase"
                style={{ color: "#94A3B8" }}
              >
                Scotland&apos;s Premier Business Acquisition Network
              </p>
            </motion.div>

            {/* Progress bar container */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="w-64 mb-4"
            >
              <div
                className="w-full h-0.5 rounded-full overflow-hidden"
                style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-100"
                  style={{
                    width: `${progress}%`,
                    background: "linear-gradient(90deg, #C9A96E, #D4AF37)",
                  }}
                />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.4 }}
              className="text-xs tracking-widest uppercase"
              style={{ color: "#94A3B8" }}
            >
              Loading Platform...
            </motion.p>
          </div>

          {/* Corner decorations */}
          <div
            className="absolute top-8 left-8 w-16 h-16 border-t border-l opacity-20"
            style={{ borderColor: "#D4AF37" }}
          />
          <div
            className="absolute top-8 right-8 w-16 h-16 border-t border-r opacity-20"
            style={{ borderColor: "#D4AF37" }}
          />
          <div
            className="absolute bottom-8 left-8 w-16 h-16 border-b border-l opacity-20"
            style={{ borderColor: "#D4AF37" }}
          />
          <div
            className="absolute bottom-8 right-8 w-16 h-16 border-b border-r opacity-20"
            style={{ borderColor: "#D4AF37" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
