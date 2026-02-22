"use client";

interface SectionStubProps {
  id: string;
  title: string;
  description: string;
  variant?: "default" | "alt";
  children?: React.ReactNode;
}

export default function SectionStub({
  id,
  title,
  description,
  variant = "default",
  children,
}: SectionStubProps) {
  const bgClass = variant === "alt" ? "bg-alt" : "bg";
  return (
    <section
      id={id}
      className={`section ${bgClass} min-h-[60vh] flex flex-col items-center justify-center`}
    >
      <div className="container stack-6 w-full">
        <h2 className="h2">{title}</h2>
        <p className="lead max-w-reading">{description}</p>
        {children}
      </div>
    </section>
  );
}
