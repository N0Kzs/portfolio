"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillsData } from "@/lib/data/skills";
import Badge from "@/components/ui/Badge";

export default function Skills() {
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
      id="skills" 
      className="section-padding content-width"
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <SectionHeading title="Skills" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
        {skillsData.map((category) => (
          <div key={category.category} className="mb-10">
            <h3 className="text-[var(--text-muted)] text-xs uppercase tracking-widest font-semibold mb-3">
              {category.category}
            </h3>
            <motion.div 
              className="flex flex-wrap gap-2"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {category.skills.map((skill) => (
                <motion.div key={skill} variants={item}>
                  <Badge label={skill} variant="skill" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
