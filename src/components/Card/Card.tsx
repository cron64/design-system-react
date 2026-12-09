import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

/*
 * Figma → React
 *   title / description (Text)        → props title, description
 *   showDescription (Boolean)         → se muestra si description viene
 *   content (children) — área punteada → children (slot)
 *   showFooter (Boolean) + Buttons    → prop footer (ReactNode)
 */
export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
};

export function Card({ title, description, footer, className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        'flex w-full flex-col gap-4 rounded-lg border border-border bg-surface p-6 shadow-xs',
        className,
      )}
      {...rest}
    >
      {(title || description) && (
        <div className="flex flex-col gap-1">
          {title && <h3 className="text-lg/[26px] font-semibold text-fg">{title}</h3>}
          {description && <p className="text-sm text-muted">{description}</p>}
        </div>
      )}
      {children}
      {footer && <div className="flex items-center justify-end gap-2">{footer}</div>}
    </div>
  );
}
