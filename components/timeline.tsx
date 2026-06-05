type TimelineEntry = {
  title: string;
  date: string;
  body: string;
  future?: boolean;
};

type TimelineProps = {
  items: TimelineEntry[];
};

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative pl-8 sm:pl-12">
      {/* Vertical rail */}
      <div className="absolute left-3 top-0 bottom-0 w-px bg-[linear-gradient(180deg,var(--accent-gold),var(--accent-sky),var(--accent-jade),transparent)] sm:left-5" />

      <div className="space-y-8">
        {items.map((item) => {
          const isFuture = item.future ?? false;
          return (
            <article key={item.title} className="relative">
              {/* Glowing dot */}
              <div
                className={`absolute -left-8 top-6 flex h-6 w-6 items-center justify-center sm:-left-12 sm:h-8 sm:w-8 ${
                  isFuture ? "opacity-50" : ""
                }`}
              >
                <span
                  className={`h-3 w-3 rounded-full sm:h-4 sm:w-4 ${
                    isFuture
                      ? "border-2 border-dashed border-(--accent-sky) bg-transparent"
                      : "bg-[linear-gradient(135deg,var(--accent-gold),var(--accent-sky))] shadow-[0_0_16px_rgba(124,226,255,0.5)]"
                  }`}
                />
              </div>

              {/* Card */}
              <div
                className={`rounded-[28px] border p-6 backdrop-blur-md sm:p-7 ${
                  isFuture
                    ? "border-dashed border-white/40 bg-white/35 opacity-70"
                    : "border-white/55 bg-white/65 shadow-[0_20px_40px_rgba(46,86,100,0.1)]"
                }`}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                        isFuture
                          ? "border border-dashed border-(--ink-soft) text-(--ink-soft)"
                          : "bg-[linear-gradient(135deg,var(--accent-gold),#fff9d5)] text-(--ink-strong) shadow-[0_6px_14px_rgba(255,206,112,0.3)]"
                      }`}
                    >
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-xl text-(--ink-strong) sm:text-2xl">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-(--ink-muted) sm:text-base">
                  {item.body}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
