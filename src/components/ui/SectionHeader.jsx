import React from 'react';

/**
 * Consistent section header component
 * @param {Object} props
 * @param {string} props.title - Section title
 * @param {string} props.subtitle - Optional subtitle
 * @param {string} props.align - 'left' | 'center' | 'right'
 * @param {boolean} props.showDivider - Show orange divider line
 */
export default function SectionHeader({
  title,
  subtitle,
  align = 'center',
  showDivider = true,
  className = '',
  id,
}) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };
  
  const dividerAlignClasses = {
    left: '',
    center: 'mx-auto',
    right: 'ml-auto',
  };
  
  return (
    <div className={`mb-8 sm:mb-10 md:mb-12 ${alignClasses[align]} ${className}`}>
      <h2 
        id={id}
        className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-tight"
      >
        {title}
      </h2>
      {showDivider && (
        <div className={`mt-3 w-20 h-1 bg-gradient-to-r from-orange-600 to-orange-700 rounded-full ${dividerAlignClasses[align]}`} />
      )}
      {subtitle && (
        <p className="mt-4 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
