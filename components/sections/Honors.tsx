"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Honors() {
  const honorsList = [
    "Magna Cum Laude",
    "Most Outstanding Graduate of BSIS",
    "Academic Gold Medalist (4th Year)",
    "Academic Silver Medalist (1st–3rd Year)"
  ];

  return (
    <motion.section 
      id="honors" 
      className="w-full bg-[var(--surface-2)]"
      style={{ padding: "2rem 1.5rem" }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="content-width flex flex-wrap justify-center gap-3">
        {honorsList.map((honor, idx) => (
          <div 
            key={idx} 
            className="bg-[var(--surface)] border border-[var(--border)] rounded-full px-4 py-2 text-sm flex items-center gap-2"
          >
            <GraduationCap className="w-4 h-4 text-[var(--accent)] shrink-0" />
            <span className="text-[var(--text)] font-medium">{honor}</span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
