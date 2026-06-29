import { useId } from "react";
import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Visible label rendered above the field. */
  label?: string;
  /** Error message rendered below the field; also flags the field as invalid. */
  error?: string;
  /** Optional helper text shown when there is no error. */
  hint?: string;
}

function Input({
  label,
  error,
  hint,
  id,
  className = "",
  disabled,
  required,
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const hasError = Boolean(error);

  const describedBy =
    [hasError ? errorId : null, hint && !hasError ? hintId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  const inputClasses = [
    "w-full rounded-lg border bg-white px-3 py-2 text-slate-900 transition-colors",
    "placeholder:text-slate-400",
    "focus:outline-none focus:ring-2 focus:ring-offset-0",
    "disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400",
    hasError
      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
      : "border-slate-300 focus:border-blue-500 focus:ring-blue-500",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-slate-700">
          {label}
          {required && (
            <span className="ml-0.5 text-red-500" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <input
        id={inputId}
        className={inputClasses}
        disabled={disabled}
        required={required}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy}
        {...rest}
      />

      {hasError ? (
        <p id={errorId} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="text-sm text-slate-500">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export default Input;
