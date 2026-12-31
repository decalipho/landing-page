import { useId } from 'react';

interface BrandPatternProps {
  className?: string;
  color?: string;
  accentColor?: string;
  opacity?: number;
  size?: number;
}

/**
 * Repeating geometric quarter-circle tile pattern derived directly
 * from the official Calipho Basic Brand Guideline 2025 brand mark.
 */
export function BrandPattern({
  className = '',
  color = '#8A00C0',
  accentColor = '#7F0075',
  opacity = 0.14,
  size = 96,
}: BrandPatternProps) {
  const id = useId();
  const patternId = `calipho-geo-${id.replace(/:/g, '')}`;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
      style={{ opacity }}
    >
      <defs>
        <pattern
          id={patternId}
          width={size * 2}
          height={size * 2}
          patternUnits="userSpaceOnUse"
        >
          {/* Tile 1: Quarter circles forming Calipho diamond motif */}
          <path
            d={`M0 ${size} A${size} ${size} 0 0 1 ${size} 0 L${size} ${size} Z`}
            fill={color}
          />
          <path
            d={`M${size} 0 A${size} ${size} 0 0 0 ${size * 2} ${size} L${size * 2} 0 Z`}
            fill={accentColor}
          />
          <path
            d={`M${size} ${size} A${size} ${size} 0 0 0 ${size * 2} ${size * 2} L${size * 2} ${size} Z`}
            fill={color}
            opacity="0.55"
          />
          <path
            d={`M0 ${size} A${size} ${size} 0 0 1 ${size} ${size * 2} L0 ${size * 2} Z`}
            fill={accentColor}
            opacity="0.35"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
