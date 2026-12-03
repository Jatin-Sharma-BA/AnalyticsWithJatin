import React from 'react';

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
  markOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Pictorial Mark Logo for Analytics with Jatin
 * 
 * Minimal, premium, and distinctive business analytics symbol representing:
 * - Business Strategy (forward upward trajectory & strategic apex)
 * - Data Insights & Analytics (ascending precision data pillars)
 * - Research & Decision-Making (focal strategic node)
 * - Growth (dynamic ascension from data to strategic outcome)
 * 
 * Palette: Navy blue (#14243A, #0F1C2E) & Strategic Teal (#1B8A89, #2DD4BF)
 */
export const BrandPictorialMark: React.FC<{ size?: number; className?: string }> = ({
  size = 40,
  className = '',
}) => {
  const dimensionClass = size <= 32 ? 'w-8 h-8' : size >= 44 ? 'w-11 h-11' : 'w-10 h-10';

  return (
    <img
      src="/assets/aistudio/AnalyticsWithJatin_bf5cdb2d.jpeg"
      alt="Analytics with Jatin logo"
      width={size}
      height={size}
      loading="eager"
      decoding="async"
      className={`${dimensionClass} shrink-0 rounded-lg bg-white object-cover border border-[#1B8A89]/40 transition-transform duration-300 group-hover:scale-105 ${className}`}
    />
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  showText = true,
  markOnly = false,
  size = 'md',
}) => {
  const pixelSize = size === 'sm' ? 32 : size === 'lg' ? 44 : 38;

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Pictorial Mark Symbol */}
      <BrandPictorialMark size={pixelSize} />

      {/* Refined Brand Wordmark Lockup */}
      {showText && !markOnly && (
        <div className="flex flex-col text-left">
          <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white font-['Manrope'] leading-tight group-hover:text-slate-100 transition-colors">
            Analytics
          </span>
          <span className="text-[10px] sm:text-[11px] font-bold tracking-widest text-[#1B8A89] uppercase font-['Manrope'] -mt-0.5">
            with Jatin
          </span>
        </div>
      )}
    </div>
  );
};
