import type { ReactNode } from "react";

export interface PageShellProps {
  title?: string;
  subtitle?: string;
  variant?: "default" | "alt";
  children: ReactNode;
}

export default function PageShell({
  title,
  subtitle,
  variant = "default",
  children,
}: PageShellProps) {
  const sectionClass = variant === "alt" ? "page bg-alt" : "page bg";

  return (
    <section className={sectionClass}>
      <div className="page-inner stack-4">
        {title != null && (
          <>
            <h1 className="h1">{title}</h1>
            {subtitle != null && <p className="lead">{subtitle}</p>}
          </>
        )}
        {children}
      </div>
    </section>
  );
}
