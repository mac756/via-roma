import React from 'react';

/**
 * Via Roma — primary button.
 * Styled as a stone tablet with bronze edge; lifts on hover.
 */

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'surface-stone text-marble-900 border border-bronze-500/60 shadow-slab ' +
    'hover:border-bronze-400 hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45),0_0_0_1px_rgba(198,153,64,0.4)]',
  secondary:
    'bg-marble-100/70 text-marble-800 border border-marble-400/50 ' +
    'hover:bg-marble-50 hover:border-marble-300',
  ghost:
    'bg-transparent text-marble-100 border border-marble-200/30 ' +
    'hover:bg-marble-100/10 hover:border-marble-200/60',
  danger:
    'surface-porphyry text-parchment-50 border border-porphyry-700 shadow-slab ' +
    'hover:border-porphyry-400',
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center gap-2 rounded-md',
        'font-display font-semibold uppercase tracking-wider',
        'transition-all duration-200 ease-out',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze-400 focus-visible:ring-offset-2 focus-visible:ring-offset-marble-900',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-slab disabled:hover:border-current',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}
