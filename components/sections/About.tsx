"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { about } from "@/lib/data/about";
import Image from "next/image";

export default function About() {
  return (
    <motion.section 
      id="about" 
      className="section-padding content-width"
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <SectionHeading title="About Me" />
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-12 items-center">
        <div className="flex justify-center md:justify-start">
          <div 
            className="w-[200px] h-[200px] rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-[var(--surface-2)]"
            style={{ outline: "3px solid var(--accent)", outlineOffset: "3px" }}
          >
            <Image 
              src={about.profileImage} 
              alt={about.name} 
              width={200} 
              height={200} 
              className="w-full h-full object-cover object-top" 
              priority 
            />
          </div>
        </div>
        <div className="flex flex-col text-center md:text-left">
          <h3 className="text-xl font-semibold text-[var(--text)] pb-1 leading-normal">{about.name}</h3>
          <p className="text-base font-medium text-[var(--accent)] mt-1">{about.role}</p>
          <p className="text-base text-[var(--text-muted)] leading-loose mt-4 max-w-3xl">
            {about.summary}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
