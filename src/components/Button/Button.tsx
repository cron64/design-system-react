import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';

/*
 * Figma → React
 *   variant  (primary | secondary | ghost | danger) → prop variant
 *   size     (sm | md | lg)                          → prop size
 *   disabled (true | false)                         → prop disabled (atributo nativo)
 *   label    (Text property)                        → children
 *   iconLeft + icon (Boolean + Instance swap)       → prop icon (si viene, se muestra)
 *   Hover / focus → CSS: hover:bg-primary-hover, focus-visible:ring-focus
 */
export const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-md font-medium',
    'transition-colors outline-none',
    'focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        primary: 'bg-primary text-on-primary hover:bg-primary-hover',
        secondary: 'bg-secondary text-fg hover:bg-secondary-hover',
        ghost: 'bg-transparent text-fg hover:bg-secondary',
        danger: 'bg-danger text-on-primary hover:bg-danger/90',
      },
      size: {
        sm: 'h-8 gap-1 px-3 text-xs',
        md: 'h-10 gap-2 px-4 text-sm',
        lg: 'h-12 gap-2 px-5 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    /** Icono a la izquierda del texto (Instance swap en Figma). */
    icon?: ReactNode;
  };

export function Button({
  variant,
  size,
  icon,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...rest}>
      {icon}
      {children}
    </button>
  );
}
