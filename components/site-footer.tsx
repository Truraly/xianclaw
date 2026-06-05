export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/40 bg-[linear-gradient(180deg,rgba(255,251,240,0.74),rgba(225,244,247,0.88))]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.95),transparent_70%)]" />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-(--ink-muted) sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-serif-display text-xl text-(--ink-strong)">
            龙虾修仙传
          </p>
          <p className="mt-2 max-w-xl leading-7">让你的龙虾替你满足修仙幻想</p>
        </div>

        <p className="text-xs text-(--ink-soft)">© 2026 龙虾修仙传</p>
      </div>
    </footer>
  );
}
