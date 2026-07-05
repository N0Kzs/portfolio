"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Vortex } from "./Vortex";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section ref={heroRef} id="hero" style={{ position: "relative", minHeight: "100vh" }} className="flex flex-col items-center justify-center section-padding">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Vortex backgroundColor="transparent" rangeY={800} particleCount={1000} />
      </div>
      <motion.div
        style={{ position: "relative", zIndex: 1 }}
        className="text-center flex flex-col items-center content-width"
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="text-[var(--text-muted)] text-base tracking-widest uppercase mb-4 block">
          Information Systems Graduate
        </span>
        <h1 className="text-6xl md:text-6xl font-bold bg-clip-text text-transparent bg-[image:var(--accent-gradient)] mb-4 pb-2">
          RJ Marc Villanueva Daligdig
        </h1>
        <p className="text-[var(--text-muted)] text-xl mb-8 max-w-2xl">
          Aspiring Full Stack Developer · WVSU Magna Cum Laude
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <a
              href="#projects"
              className="text-white hover:opacity-90 rounded-lg px-8 py-4 text-lg font-medium transition-opacity inline-block bg-[image:var(--accent-gradient)]"
            >
              View Projects
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
          >
            <a
              href="/resume.pdf"
              download
              className="border border-[var(--accent)] text-[var(--accent)] bg-transparent hover:bg-[var(--accent-light)] rounded-lg px-8 py-4 text-lg font-medium transition-colors inline-block"
            >
              Download Resume
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
