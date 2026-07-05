import React from "react";

interface BadgeProps {
  label: string;
  variant?: "skill" | "stack";
  icon?: React.ReactNode;
}

export default function Badge({ label, variant = "skill", icon }: BadgeProps) {
  const isStack = variant === "stack";
  
  return (
    <span 
      className={`flex items-center gap-1.5 w-fit rounded-full text-sm font-medium ${
        isStack 
          ? "bg-[var(--accent-light)] text-[var(--accent)] px-4 py-1.5" 
          : "bg-[var(--surface-2)] text-[var(--text-muted)] px-4 py-2"
      }`}
    >
      {icon}
      {label}
    </span>
  );
}
