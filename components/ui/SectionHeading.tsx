import React from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-16">
      <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text)]">
        {title}
      </h2>
      <div className="h-[3px] w-12 mt-4 bg-[image:var(--accent-gradient)] rounded-full" />
      {subtitle && (
        <p className="mt-2 text-base text-[var(--text-muted)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
