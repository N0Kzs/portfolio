"use client";

import ThemeToggle from "@/components/ui/ThemeToggle";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -70% 0px" } // Triggers when section top crosses the upper third of screen
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const links = [
    { href: "#about", label: "About" },
    { href: "#education", label: "Education" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed top-0 z-50 w-full h-14 backdrop-blur-[8px] border-b border-[var(--border)] flex items-center justify-between px-6 md:px-12"
      style={{ backgroundColor: "color-mix(in srgb, var(--bg) 80%, transparent)" }}
    >
      <div className="font-semibold text-lg text-[var(--text)]">RJ Marc</div>
      <div className="hidden md:flex gap-6 items-center">
        {links.map((link) => {
          const isActive = activeSection === link.href.substring(1);
          return (
            <a 
              key={link.href}
              href={link.href} 
              className={`transition-colors font-medium ${
                isActive 
                  ? "text-[var(--accent)]" 
                  : "text-[var(--text-muted)] hover:text-[var(--accent)]"
              }`}
              style={isActive ? { fontWeight: 600 } : {}}
            >
              {link.label}
            </a>
          );
        })}
      </div>
      <div>
        <ThemeToggle />
      </div>
    </motion.nav>
  );
}
