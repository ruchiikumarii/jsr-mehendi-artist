import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, light = false }) => {
  return (
    <div className="text-center mb-16 px-4">
      <h2 className={`text-4xl md:text-5xl font-serif font-bold mb-4 ${light ? 'text-white' : 'text-brand-green'}`}>
        {title}
      </h2>
      <div className="flex justify-center items-center mb-4">
        <span className="h-px w-16 bg-brand-gold"></span>
        <span className={`mx-4 text-2xl ${light ? 'text-brand-gold' : 'text-brand-green'}`}>❧</span>
        <span className="h-px w-16 bg-brand-gold"></span>
      </div>
      {subtitle && (
        <p className={`text-lg md:text-xl font-sans max-w-2xl mx-auto ${light ? 'text-gray-300' : 'text-gray-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};