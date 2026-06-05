import { ReactNode } from "react";

type SectionShellProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

export function SectionShell({
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: SectionShellProps) {
  return (
    <section className={`relative overflow-hidden ${className}`}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-(--ink-soft)">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="font-serif-display text-3xl leading-tight text-(--ink-strong) sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {intro ? (
            <p className="mt-5 max-w-2xl text-base leading-8 text-(--ink-muted) sm:text-lg">
              {intro}
            </p>
          ) : null}
        </div>
        <div className="mt-10 lg:mt-14">{children}</div>
      </div>
    </section>
  );
}
