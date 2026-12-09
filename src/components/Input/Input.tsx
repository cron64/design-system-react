import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

/*
 * Figma → React
 *   label / placeholder / helperText (Text)  → props label, placeholder, helperText
 *   showLabel / showHelper (Boolean)         → se muestran si la prop viene
 *   iconLeft + icon (Boolean + Instance swap) → prop icon
 *   state=focus    → CSS (:focus-within)
 *   state=error    → prop error (el mensaje reemplaza a helperText)
 *   state=disabled → prop disabled
 */
export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label?: string;
  helperText?: string;
  /** Mensaje de error. Si existe, el campo se pinta en rojo. */
  error?: string;
  icon?: ReactNode;
};

export function Input({
  label,
  helperText,
  error,
  icon,
  disabled,
  id,
  className,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const message = error ?? helperText;
  const messageId = message ? `${inputId}-message` : undefined;

  return (
    <div className={cn('flex w-full flex-col gap-1', disabled && 'opacity-60', className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-fg">
          {label}
        </label>
      )}
      <div
        className={cn(
          'flex h-10 items-center gap-2 rounded-md border bg-surface px-3 transition-colors',
          'focus-within:border-focus focus-within:ring-1 focus-within:ring-focus',
          error ? 'border-border-danger' : 'border-border-strong',
          disabled && 'bg-subtle',
          '[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted',
        )}
      >
        {icon}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={messageId}
          className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted disabled:cursor-not-allowed"
          {...rest}
        />
      </div>
      {message && (
        <p id={messageId} className={cn('text-xs', error ? 'text-danger-fg' : 'text-muted')}>
          {message}
        </p>
      )}
    </div>
  );
}
