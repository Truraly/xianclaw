"use client";

import { useState } from "react";
import { gateCommand } from "@/content/site-content";

export function CopyButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(gateCommand.body);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex shrink-0 items-center justify-center rounded-full border border-[rgba(255,220,131,0.9)] bg-[linear-gradient(135deg,var(--accent-gold),#fff7cf)] px-7 py-3 text-sm font-semibold text-(--ink-strong) shadow-[0_18px_28px_rgba(255,214,111,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_34px_rgba(255,214,111,0.38)]"
    >
      {copied ? "已复制命令" : "开始修行"}
    </button>
  );
}
