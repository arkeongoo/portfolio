import React from "react";

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ className, ...props }) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}

/** Google-ish: light surface, subtle border, gentle shadow */
export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-200/70 bg-white shadow-[0_1px_1px_rgba(0,0,0,0.04),0_12px_32px_-18px_rgba(0,0,0,0.18)]",
        className
      )}
      {...props}
    />
  );
}

export function Chip({ children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700",
        className
      )}
    >
      {children}
    </span>
  );
}

export function Button({ as: Comp = "button", className, variant = "primary", ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition active:translate-y-[1px] focus:outline-none focus:ring-2 focus:ring-blue-500/40";
  const styles = {
    primary: "bg-zinc-900 text-white hover:bg-zinc-800",
    soft: "bg-blue-600 text-white hover:bg-blue-500",
    ghost: "border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50",
    subtle: "text-zinc-700 hover:text-zinc-900 hover:bg-zinc-50",
  };
  return <Comp className={cn(base, styles[variant], className)} {...props} />;
}

export function Divider({ className }) {
  return <div className={cn("h-px w-full bg-zinc-200", className)} />;
}

export function Anchor({ className, ...props }) {
  return (
    <a
      className={cn(
        "font-semibold text-zinc-700 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 hover:decoration-zinc-400",
        className
      )}
      {...props}
    />
  );
}

/* minimal icons */
export function Icon({ name, className }) {
  const c = cn("size-4", className);
  switch (name) {
    case "arrow":
      return (
        <svg className={c} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M7.5 4.5L13 10l-5.5 5.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "link":
      return (
        <svg className={c} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M8.2 10.9 6.9 12.2a3 3 0 0 1-4.2 0 3 3 0 0 1 0-4.2l1.3-1.3a3 3 0 0 1 4.2 0"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M11.8 9.1l1.3-1.3a3 3 0 0 1 4.2 0 3 3 0 0 1 0 4.2l-1.3 1.3a3 3 0 0 1-4.2 0"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M7.5 12.5l5-5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "mail":
      return (
        <svg className={c} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M3.5 6.5 10 10.8 16.5 6.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 6h11A1.5 1.5 0 0 1 17 7.5v6A1.5 1.5 0 0 1 15.5 15h-11A1.5 1.5 0 0 1 3 13.5v-6A1.5 1.5 0 0 1 4.5 6Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}
