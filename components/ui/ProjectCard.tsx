"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/lib/data/projects";
import Badge from "./Badge";
import Image from "next/image";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 9 18v4" />
  </svg>
);

export default function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div 
      className={`card p-7 cursor-pointer flex flex-col ${expanded ? "h-fit" : "h-[400px]"}`}
      onClick={() => setExpanded(!expanded)}
      layout
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, boxShadow: "0 8px 32px rgba(37,99,235,0.12)" }}
    >
      <div className="flex flex-col flex-1">
        <div className="flex justify-between items-start">
          <div className="w-12 h-12 relative bg-white rounded flex items-center justify-center shrink-0 border border-[var(--border)] overflow-hidden">
            <Image src={project.logo} alt={`${project.name} logo`} fill className="object-contain p-1" />
          </div>
          <a 
            href={project.github || "#"} 
            target="_blank" 
            rel="noopener noreferrer" 
            onClick={(e) => e.stopPropagation()} 
            className="p-2 -mt-2 -mr-2 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            title="View Source on GitHub"
          >
            <GithubIcon className="w-6 h-6" />
          </a>
        </div>
        
        <h3 className="text-[var(--text)] font-semibold text-xl mt-3">{project.name}</h3>
        <p className="text-[var(--text-muted)] text-base mt-1">{project.role}</p>
        
        {!expanded && (
          <p className="text-[var(--text-muted)] text-base mt-2 line-clamp-2 leading-relaxed">
            {project.summary}
          </p>
        )}
        
        <div className="flex flex-wrap gap-2 mt-3">
          {project.stack.map(tech => (
            <Badge key={tech} label={tech} variant="stack" />
          ))}
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-4 border-t border-[var(--border)]">
                <p className="text-[var(--text)] text-base leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-col gap-4">
                  {project.screenshots.map((screenshot, i) => (
                    <div key={i} className="aspect-video relative bg-[var(--surface-2)] rounded-md border border-[var(--border)] overflow-hidden shrink-0 flex items-center justify-center">
                      <Image src={screenshot} alt={`${project.name} screenshot ${i + 1}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="text-[var(--accent)] text-sm mt-auto pt-4 font-medium">
          {expanded ? "See less ↑" : "See more ↓"}
        </div>
      </div>
    </motion.div>
  );
}
