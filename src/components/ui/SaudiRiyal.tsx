// src/components/ui/SaudiRiyal.tsx
import React from 'react';

interface SaudiRiyalIconProps {
  className?: string;
  label?: string;
}

/**
 * Official Saudi Riyal Symbol (SAMA — Saudi Central Bank, Feb 2025, Unicode U+20C1).
 * Uses currentColor so it seamlessly inherits text color across gold, light, and dark themes.
 */
export function SaudiRiyalIcon({
  className = 'inline-block h-[0.88em] w-auto shrink-0 align-[-0.1em]',
  label = 'ريال سعودي',
}: SaudiRiyalIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1124.14 1256.39"
      fill="currentColor"
      role="img"
      aria-label={label}
      className={className}
    >
      <path d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z" />
      <path d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v135.2l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v135.2c50.67-28.45,95.68-66.33,132.25-111v-426.34l132.25-28.11v454.45c50.67-28.45,95.68-66.33,132.25-111v-454.45l330.68-70.33Z" />
    </svg>
  );
}

interface PriceDisplayProps {
  amount: number;
  className?: string;
  iconClassName?: string;
}

/**
 * Formats a SAR amount with Western/English digits and the official Saudi Riyal SVG symbol
 * placed to the left of the number (matching both RTL flow and SAMA guidelines).
 */
export function PriceDisplay({ amount, className = '', iconClassName }: PriceDisplayProps) {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(amount || 0);

  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap tabular-nums ${className}`}>
      <span dir="ltr">{formatted}</span>
      <SaudiRiyalIcon className={iconClassName} />
    </span>
  );
}
