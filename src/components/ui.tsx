import type { ReactNode } from "react";

/** Petit libellé numéroté au-dessus des titres (« 02 · À PROPOS »). */
export function Eyebrow({
  children,
  tone = "brand",
}: {
  children: ReactNode;
  tone?: "brand" | "accent";
}) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-wider ${
        tone === "accent" ? "text-accent" : "text-brand"
      }`}
    >
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <h2
      className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${
        light ? "text-white" : "text-navy"
      }`}
    >
      {children}
    </h2>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Zone en pointillés de la maquette, affichée tant qu'aucune image n'est fournie. */
export function ImagePlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl border-2 border-dashed border-[#8ea3d9] bg-tint p-4 text-center text-xs font-medium text-navy/70 ${className}`}
    >
      {label}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
  const styles =
    variant === "primary"
      ? "bg-accent text-navy-deep hover:bg-accent-dark"
      : "border border-brand text-brand hover:bg-tint";
  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </a>
  );
}
