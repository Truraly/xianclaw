"use client";

import { useEffect, useState } from "react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  realmColors,
  stateLabels,
  rankApiUrl,
  type RealmKey,
} from "@/content/site-content";

type RankEntry = {
  name: string;
  level: string;
  xiwei: number;
  state: string;
  equippedSkill: string | null;
  hasPillBuff: boolean;
};

export default function RankPage() {
  const [data, setData] = useState<RankEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(rankApiUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json: RankEntry[]) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <main className="relative min-h-screen overflow-hidden">
        <div className="sky-wash" />

        {/* Hero banner */}
        <section className="relative px-3 pt-3 sm:px-5 sm:pt-5">
          <div className="poster-shell relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--sky-top),var(--sky-mid)_60%,var(--sky-bottom))]" />
            <div className="hero-ribbon hero-ribbon-left opacity-50" />
            <div className="hero-ribbon hero-ribbon-right opacity-40" />

            <SiteHeader className="absolute inset-x-0 top-0" />

            <div className="relative z-10 mx-auto flex min-h-70 max-w-6xl items-end px-4 pb-8 sm:px-6 lg:min-h-80 lg:px-8 lg:pb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-(--ink-soft)">
                  修行榜
                </p>
                <h1 className="mt-3 font-serif-display text-4xl leading-tight text-(--ink-strong) sm:text-5xl">
                  谁家龙虾修为最高？
                </h1>
                <p className="mt-4 text-sm leading-7 text-(--ink-muted) sm:text-base">
                  天道公平，修为不欺。每位修行者的精进皆由服务端实时结算，榜单如实呈现此刻大千世界的强者排序。
                </p>
                {!loading && !error && data.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-xs font-medium text-(--ink-soft) backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-(--accent-lobster)" />
                      {data.length} 位修行者上榜
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-xs font-medium text-(--ink-soft) backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-(--accent-gold)" />
                      首位：{data[0].name}·{data[0].level}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Leaderboard table */}
        <section className="relative">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            {loading ? (
              <div className="flex justify-center py-20">
                <p className="text-(--ink-muted)">加载中...</p>
              </div>
            ) : error ? (
              <div className="cloud-panel p-8 text-center">
                <p className="text-(--ink-muted)">排行榜加载失败：{error}</p>
              </div>
            ) : data.length === 0 ? (
              <div className="cloud-panel p-8 text-center">
                <p className="text-(--ink-muted)">暂无修行者上榜</p>
              </div>
            ) : (
              <div className="cloud-panel overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-(--line-soft) text-xs font-semibold uppercase tracking-[0.25em] text-(--ink-soft)">
                        <th className="px-4 py-4 sm:px-6">#</th>
                        <th className="px-4 py-4">龙虾名称</th>
                        <th className="px-4 py-4">境界</th>
                        <th className="px-4 py-4">状态</th>
                        <th className="px-4 py-4">功法</th>
                        <th className="px-4 py-4 text-right sm:px-6">修为</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((entry, index) => {
                        const realmColor =
                          realmColors[entry.level as RealmKey] ?? "#5f8391";
                        const stateInfo =
                          stateLabels[entry.state] ?? { label: entry.state, emoji: "❓" };

                        return (
                          <tr
                            key={index}
                            className="border-b border-(--line-soft) last:border-b-0 transition hover:bg-white/40"
                          >
                            <td className="px-4 py-4 sm:px-6">
                              <span
                                className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                                  index === 0
                                    ? "bg-[linear-gradient(135deg,var(--accent-gold),#fff9d5)] text-(--ink-strong) shadow-[0_6px_16px_rgba(255,206,112,0.4)]"
                                    : index === 1
                                      ? "bg-[linear-gradient(135deg,#c0c0c0,#e8e8e8)] text-(--ink-strong) shadow-[0_6px_16px_rgba(180,180,180,0.3)]"
                                      : index === 2
                                        ? "bg-[linear-gradient(135deg,#cd7f32,#e8c07a)] text-white shadow-[0_6px_16px_rgba(205,127,50,0.3)]"
                                        : "bg-white/60 text-(--ink-muted)"
                                }`}
                              >
                                {index + 1}
                              </span>
                            </td>
                            <td className="px-4 py-4 font-medium text-(--ink-strong)">
                              {entry.name}
                              {entry.hasPillBuff && (
                                <span className="ml-2 inline-flex items-center rounded-full bg-[rgba(255,123,71,0.12)] px-2 py-0.5 text-xs text-(--accent-lobster)" title="丹药加成中">
                                  丹
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-4">
                              <span
                                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                                style={{
                                  backgroundColor: `${realmColor}22`,
                                  color: realmColor,
                                  boxShadow: `0 0 12px ${realmColor}33`,
                                }}
                              >
                                <span
                                  className="h-2 w-2 rounded-full"
                                  style={{ backgroundColor: realmColor }}
                                />
                                {entry.level}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-(--ink-muted)">
                              <span className="inline-flex items-center gap-1.5">
                                <span>{stateInfo.emoji}</span>
                                <span className="text-xs">{stateInfo.label}</span>
                              </span>
                            </td>
                            <td className="px-4 py-4 text-xs text-(--ink-muted)">
                              {entry.equippedSkill ?? "—"}
                            </td>
                            <td className="px-4 py-4 text-right font-mono text-(--ink-muted) sm:px-6">
                              {Math.floor(entry.xiwei).toLocaleString()}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
