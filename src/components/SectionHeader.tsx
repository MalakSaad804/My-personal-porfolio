import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

/**
 * Reusable section header for main sections.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle
}) => {
  return (
    <div className="mb-8">
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight gradient-text">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm md:text-base text-slate-300 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};

