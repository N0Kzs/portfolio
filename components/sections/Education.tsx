"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { education } from "@/lib/data/education";
import Image from "next/image";
import Badge from "@/components/ui/Badge";
import { GraduationCap } from "lucide-react";

export default function Education() {
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, scale: 0.85 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  };

  return (
    <motion.section 
      id="education" 
      className="section-padding content-width"
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <SectionHeading title="Education" />
      <div className="card p-6 flex flex-col md:flex-row gap-6 items-start">
        <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 bg-white rounded-full flex items-center justify-center border border-[var(--border)] shadow-sm overflow-hidden p-2">
          <Image src={education.logo} alt="Education Logo" width={128} height={128} className="w-full h-full object-contain" />
        </div>
        <div className="flex flex-col flex-1">
          <h3 className="text-2xl font-semibold text-[var(--text)]">{education.school}</h3>
          <p className="text-base leading-relaxed text-[var(--text-muted)] mt-1">{education.degree}</p>
          <p className="text-base leading-relaxed text-[var(--text-muted)]">{education.major}</p>
          <p className="text-base mt-1 text-[var(--text-muted)]">{education.graduationYear}</p>
          
          <motion.div 
            className="flex flex-wrap gap-2 mt-4"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {education.honors.map((honor, idx) => (
              <motion.div key={idx} variants={item}>
                <Badge 
                  variant="skill" 
                  label={honor.label} 
                  icon={<GraduationCap className="w-[0.875rem] h-[0.875rem] text-[var(--accent)]" />} 
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
