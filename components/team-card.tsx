import Image, { type StaticImageData } from "next/image";

export function TeamCard({
  name,
  tag,
  intro,
  qrSrc,
}: {
  name: string;
  tag: string;
  intro: string;
  qrSrc: StaticImageData;
}) {
  return (
    <article className="cloud-panel flex flex-col p-6">
      <div className="flex-1">
        <h3 className="font-serif-display text-xl text-(--ink-strong)">
          {name}
        </h3>
        <p className="mt-1 text-xs font-semibold tracking-wide text-(--accent-lobster)">
          {tag}
        </p>
        <p className="mt-4 text-sm leading-7 text-(--ink-muted)">
          {intro}
        </p>
      </div>
      <div className="mt-6 flex justify-center">
        <div className="relative h-36 w-36 overflow-hidden rounded-2xl border border-white/60 bg-white shadow-[0_12px_28px_rgba(46,86,100,0.1)]">
          <Image
            src={qrSrc}
            alt={`${name} 微信二维码`}
            fill
            sizes="144px"
            className="object-cover"
          />
        </div>
      </div>
    </article>
  );
}
