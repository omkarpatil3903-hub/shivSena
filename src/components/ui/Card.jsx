import React from 'react';
import { motion } from 'framer-motion';

/**
 * Production-quality Card component with consistent styling
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.variant - 'elevated' | 'outlined' | 'flat'
 * @param {boolean} props.hoverable - Enable hover effects
 * @param {boolean} props.clickable - Enable click cursor
 * @param {function} props.onClick - Click handler
 * @param {string} props.className - Additional classes
 */
const Card = React.forwardRef(function Card({ 
  children, 
  variant = 'elevated',
  hoverable = false,
  clickable = false,
  onClick,
  className = '',
  ...props 
}, ref) {
  const baseClasses = 'rounded-lg sm:rounded-xl overflow-hidden transition-all duration-300';
  
  const variantClasses = {
    elevated: 'bg-white shadow-md sm:shadow-lg border border-orange-100',
    outlined: 'bg-white border border-orange-200',
    flat: 'bg-white',
  };
  
  const hoverClasses = hoverable 
    ? 'active:shadow-lg sm:hover:shadow-2xl sm:hover:-translate-y-1 active:scale-[0.98] sm:hover:border-orange-200' 
    : '';
    
  const clickableClasses = clickable || onClick 
    ? 'cursor-pointer active:scale-[0.98]' 
    : '';

  const Component = hoverable ? motion.div : 'div';
  const motionProps = hoverable ? {
    whileHover: { y: -4 },
    transition: { duration: 0.2, ease: 'easeOut' }
  } : {};

  return (
    <Component
      ref={ref}
      className={`${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${clickableClasses} ${className}`}
      onClick={onClick}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
});

// Card sub-components for consistent structure
Card.Header = function CardHeader({ children, className = '', gradient = false }) {
  const gradientClass = gradient 
    ? 'bg-gradient-to-r from-orange-500 to-orange-600' 
    : 'bg-orange-500';
    
  return (
    <div className={`${gradientClass} text-white px-3 sm:px-4 py-2.5 sm:py-3 ${className}`}>
      {children}
    </div>
  );
};

Card.Body = function CardBody({ children, className = '', padding = 'md' }) {
  const paddingClasses = {
    sm: 'p-2.5 sm:p-3',
    md: 'p-3 sm:p-4 md:p-6',
    lg: 'p-4 sm:p-6 md:p-8',
  };
  
  return (
    <div className={`${paddingClasses[padding]} ${className}`}>
      {children}
    </div>
  );
};

Card.Footer = function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-50 border-t border-slate-200 ${className}`}>
      {children}
    </div>
  );
};

Card.Image = function CardImage({ src, alt, className = '', aspectRatio = '16/9' }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio }}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
      />
    </div>
  );
};

export default Card;
