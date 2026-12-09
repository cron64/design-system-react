import { useEffect, useId, useRef, useState, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { CheckIcon } from '../Icon/icons';

/*
 * Figma → React
 *   checked  (false | true | indeterminate) → prop checked (controlado) o defaultChecked
 *   disabled (true | false)                 → prop disabled
 *   label / description (Text)              → props label, description
 *   showDescription (Boolean)               → se muestra si description viene
 *   hover / focus → CSS: hover:border-focus, focus-visible:ring-focus
 */
export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'checked' | 'defaultChecked' | 'onChange'
> & {
  label: string;
  description?: string;
  /** Controlado. "indeterminate" = algunos de un grupo marcados. */
  checked?: boolean | 'indeterminate';
  /** No controlado. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

export function Checkbox({
  label,
  description,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  id,
  className,
  ...rest
}: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const descriptionId = description ? `${inputId}-description` : undefined;

  const isControlled = checked !== undefined;
  const [internal, setInternal] = useState<boolean>(defaultChecked);
  const state = isControlled ? checked : internal;

  // "indeterminate" no existe como atributo HTML: se pone por JS.
  // El navegador lo expone como aria-checked="mixed".
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = state === 'indeterminate';
  }, [state]);

  return (
    <div className={cn('flex items-start gap-2', disabled && 'opacity-50', className)}>
      <span className="relative mt-0.5 flex size-4 shrink-0">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          checked={state === true}
          disabled={disabled}
          aria-describedby={descriptionId}
          onChange={(e) => {
            if (!isControlled) setInternal(e.target.checked);
            onCheckedChange?.(e.target.checked);
          }}
          className={cn(
            'size-4 cursor-pointer appearance-none rounded-sm border border-border-strong bg-surface transition-colors',
            'hover:not-checked:not-indeterminate:border-focus',
            'checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary',
            'outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
            'disabled:cursor-not-allowed',
          )}
          {...rest}
        />
        {state === true && (
          <CheckIcon className="pointer-events-none absolute inset-0 m-auto size-3.5 text-on-primary" />
        )}
        {state === 'indeterminate' && (
          <span className="pointer-events-none absolute inset-0 m-auto h-0.5 w-2 rounded-full bg-on-primary" />
        )}
      </span>
      <div className="flex flex-col gap-0.5">
        <label
          htmlFor={inputId}
          className={cn('text-sm font-medium text-fg', disabled ? 'cursor-not-allowed' : 'cursor-pointer')}
        >
          {label}
        </label>
        {description && (
          <p id={descriptionId} className="text-xs text-muted">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
