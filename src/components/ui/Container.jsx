import React from 'react';

/**
 * Consistent container component for max-width and padding
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} props.size - 'sm' | 'md' | 'lg' | 'xl' | 'full'
 * @param {boolean} props.noPadding - Remove horizontal padding
 */
export default function Container({
  children,
  size = 'lg',
  noPadding = false,
  className = '',
}) {
  const sizeClasses = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-7xl',
    xl: 'max-w-[1400px]',
    full: 'max-w-full',
  };
  
  const paddingClass = noPadding ? '' : 'px-3 sm:px-4 md:px-6';
  
  return (
    <div className={`${sizeClasses[size]} mx-auto ${paddingClass} ${className}`}>
      {children}
    </div>
  );
}
