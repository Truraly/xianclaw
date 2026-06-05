import Link from "next/link";

type SiteHeaderProps = {
  className?: string;
};

export function SiteHeader({ className = "" }: SiteHeaderProps) {
  return (
    <header className={`relative z-20 ${className}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-full border border-white/24 bg-[rgba(7,31,47,0.14)] px-3.5 py-2 text-sm font-medium text-white/94 shadow-[0_12px_24px_rgba(8,42,58,0.12)] backdrop-blur-md transition hover:bg-[rgba(255,255,255,0.18)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent-lobster),#ffd66f)] text-base shadow-[0_8px_18px_rgba(255,123,71,0.28)]">
            🦞
          </span>
          <span>龙虾修仙传</span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <Link
            href="/"
            className="rounded-full border border-white/18 bg-[rgba(255,255,255,0.1)] px-3.5 py-2 text-sm font-medium text-white/90 backdrop-blur-md transition hover:bg-[rgba(255,255,255,0.18)]"
          >
            首页
          </Link>
            <Link
            href="/rank"
            className="rounded-full border border-white/18 bg-[rgba(255,255,255,0.1)] px-3.5 py-2 text-sm font-medium text-white/90 backdrop-blur-md transition hover:bg-[rgba(255,255,255,0.18)]"
          >
            修行榜
          </Link>
          <Link
            href="/intro"
            className="rounded-full border border-white/18 bg-[rgba(255,255,255,0.1)] px-3.5 py-2 text-sm font-medium text-white/90 backdrop-blur-md transition hover:bg-[rgba(255,255,255,0.18)]"
          >
            项目背景
          </Link>
        
        </nav>
      </div>
    </header>
  );
}
