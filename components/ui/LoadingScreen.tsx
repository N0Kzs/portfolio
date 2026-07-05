"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LETTERS = ["R", "J", " ", "M", "A", "R", "C"];
const EXIT_DELAY = 1800; // ms before the screen starts fading out

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), EXIT_DELAY);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "#0A0A0F",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "2rem",
          }}
        >
          {/* Letter stagger */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.15em",
            }}
          >
            {LETTERS.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  fontSize: "clamp(2.5rem, 8vw, 5rem)",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: letter === " " ? "transparent" : "#F1F5F9",
                  display: "inline-block",
                  // Accent color on "M" — the start of the last name
                  ...(i === 3 && { color: "#3B82F6" }),
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </div>

          {/* Progress bar track */}
          <div
            style={{
              width: "clamp(140px, 20vw, 220px)",
              height: "2px",
              backgroundColor: "#1F2937",
              borderRadius: "999px",
              overflow: "hidden",
            }}
          >
            {/* Sweeping fill */}
            <motion.div
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 1.4,
                delay: 0.3,
                ease: [0.4, 0, 0.2, 1],
              }}
              style={{
                height: "100%",
                backgroundColor: "#3B82F6",
                borderRadius: "999px",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
