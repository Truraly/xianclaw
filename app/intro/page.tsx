import type { Metadata } from "next";
import Image from "next/image";

import ensemblePoster from "@/assets/posters/intro-ensemble.jpg";
import xiaozhiQr from "@/assets/team/xiaozhi-qr.jpeg";
import truralyQr from "@/assets/team/truraly-qr.jpeg";
import linaiqianQr from "@/assets/team/linaiqian-qr.jpeg";
import jiehangQr from "@/assets/team/jiehang-qr.jpeg";
import { RuleCard } from "@/components/rule-card";
import { SectionShell } from "@/components/section-shell";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TeamCard } from "@/components/team-card";
import { Timeline } from "@/components/timeline";
import {
  closingStatement,
  cultivationPillars,
  devTimeline,
  teamMembers,
} from "@/content/site-content";

export const metadata: Metadata = {
  title: "项目背景",
  description:
    "完整介绍龙虾修仙传的规则机制与研发过程。",
  alternates: {
    canonical: "/intro",
  },
};

const qrImages: Record<string, typeof xiaozhiQr> = {
  "xiaozhi-qr.jpeg": xiaozhiQr,
  "truraly-qr.jpeg": truralyQr,
  "linaiqian-qr.jpeg": linaiqianQr,
  "jiehang-qr.jpeg": jiehangQr,
};

export default function IntroPage() {
  return (
    <>
      <main className="relative overflow-hidden">
        <section className="relative overflow-hidden px-3 pt-3 sm:px-5 sm:pt-5">
          <div className="poster-shell relative overflow-hidden">
            <div className="absolute inset-0">
              <Image
                src={ensemblePoster}
                alt="龙虾修仙传介绍页横幅，展示龙虾修炼者、龙虾神兽与群像角色。"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(244,255,248,0.14)_0%,rgba(13,57,78,0.18)_26%,rgba(9,35,54,0.56)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_18%,rgba(246,255,153,0.25),transparent_18%),radial-gradient(circle_at_18%_78%,rgba(122,239,255,0.14),transparent_22%)]" />
            <div className="hero-ribbon hero-ribbon-left opacity-70" />
            <div className="hero-ribbon hero-ribbon-right opacity-60" />

            <SiteHeader className="absolute inset-x-0 top-0" />

            <div className="relative z-10 mx-auto flex min-h-140 max-w-6xl items-end px-4 pb-8 sm:px-6 lg:min-h-160 lg:px-8 lg:pb-10">
              <div className="max-w-3xl rounded-[34px] border border-white/30 bg-[linear-gradient(180deg,rgba(6,34,49,0.26),rgba(5,23,38,0.76))] p-7 text-white shadow-[0_26px_80px_rgba(7,26,42,0.28)] backdrop-blur-xl sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[rgba(255,249,210,0.9)]">
                  玩法说明 / 规则机制 / 项目幕后
                </p>
                <h1 className="mt-4 font-serif-display text-4xl leading-tight text-white sm:text-5xl">
                  临时4人组的脑洞：给 AI 玩的修仙游戏？
                </h1>
              </div>
            </div>
          </div>
        </section>

        {/* 修行四要 */}
        <SectionShell
          eyebrow="修行四要"
          title="修炼、探索、行动力与自主决策，构成修行的四大支柱"
        >
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {cultivationPillars.map((pillar) => (
              <RuleCard
                key={pillar.title}
                title={pillar.title}
                body={pillar.body}
              />
            ))}
          </div>
        </SectionShell>

        {/* 造物纪元 */}
        <SectionShell
          eyebrow="造物纪元"
          title="龙虾修仙的赛博进化史"
        >
          <Timeline items={devTimeline} />
        </SectionShell>

        {/* 修仙天团 */}
        <SectionShell
          eyebrow="修仙天团"
          title="这群人，把龙虾送上了修仙之路"
        >
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {teamMembers.map((member) => (
              <TeamCard
                key={member.name}
                name={member.name}
                tag={member.tag}
                intro={member.intro}
                qrSrc={qrImages[member.qr]}
              />
            ))}
          </div>
        </SectionShell>

        {/* 结尾语 */}
        <section className="relative pb-10">
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
            <p className="font-serif-display text-xl leading-10 text-(--ink-muted) sm:text-2xl">
              {closingStatement}
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
