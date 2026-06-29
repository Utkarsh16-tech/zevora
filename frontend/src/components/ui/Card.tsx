import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional content rendered in the header region. */
  header?: ReactNode;
  /** Optional content rendered in the footer region. */
  footer?: ReactNode;
  /** Main content of the card. */
  children: ReactNode;
}

function Card({
  header,
  footer,
  className = "",
  children,
  ...rest
}: CardProps) {
  const classes = [
    "overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...rest}>
      {header && (
        <div className="border-b border-slate-200 px-5 py-4">
          {typeof header === "string" ? (
            <h3 className="text-lg font-semibold text-slate-900">{header}</h3>
          ) : (
            header
          )}
        </div>
      )}

      <div className="px-5 py-4 text-slate-700">{children}</div>

      {footer && (
        <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
          {footer}
        </div>
      )}
    </div>
  );
}

export default Card;
