type RuleCardProps = {
  title: string;
  bullets?: string[];
  body?: string;
};

export function RuleCard({ title, bullets, body }: RuleCardProps) {
  return (
    <article className="cloud-panel p-6">
      <h3 className="font-serif-display text-2xl text-(--ink-strong)">
        {title}
      </h3>
      {body ? (
        <p className="mt-5 text-sm leading-7 text-(--ink-muted) sm:text-base">
          {body}
        </p>
      ) : null}
      {bullets ? (
        <ul className="mt-5 space-y-3 text-sm leading-7 text-(--ink-muted) sm:text-base">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span className="mt-2 h-2.5 w-2.5 rounded-full bg-(--accent-lime) shadow-[0_0_12px_rgba(214,244,102,0.7)]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
