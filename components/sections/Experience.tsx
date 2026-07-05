"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { experienceData } from "@/lib/data/experience";
import Image from "next/image";

export default function Experience() {
  return (
    <motion.section 
      id="experience" 
      className="section-padding content-width"
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <SectionHeading title="Experience" />
      
      <div className="flex flex-col gap-12">
        {experienceData.map((item) => (
          <div key={item.id} className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-12">
            <div className="flex flex-col">
              {item.awardingPhoto && (
                <div className="mb-6 w-full rounded-lg overflow-hidden border border-[var(--border)] relative aspect-video md:aspect-square lg:aspect-[4/3]">
                  <Image src={item.awardingPhoto} alt={item.role} fill className="object-cover" />
                </div>
              )}
              <h3 className="text-[var(--accent)] font-bold text-xl">{item.company}</h3>
              <p className="text-[var(--text)] font-semibold text-lg">{item.role}</p>
              <p className="text-[var(--text-muted)] text-base mt-1">{item.date}</p>
            </div>
            
            <div className="flex flex-col gap-3">
              {item.bullets.map((bullet, idx) => (
                <div key={idx} className="flex gap-3">
                  <span className="text-[var(--accent)] shrink-0 select-none mt-[2px]">—</span>
                  <p className="text-[var(--text)] text-base leading-loose">{bullet}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
