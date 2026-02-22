"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CompetencyItem, CompetencyGapInfo } from "@/data/competencies";

const AURORA_COLORS = [
  "rgba(16, 185, 129, 0.85)",
  "rgba(6, 182, 212, 0.85)",
  "rgba(139, 92, 246, 0.85)",
  "rgba(192, 132, 252, 0.85)",
];

interface AuroraStatsCardProps {
  items: CompetencyItem[];
  gapInfo?: CompetencyGapInfo | null;
  index?: number;
}

export default function AuroraStatsCard({
  items,
  gapInfo,
  index = 0,
}: AuroraStatsCardProps) {
  const total = items.reduce((s, i) => s + i.percent, 0);
  const gap = Math.max(0, 100 - total);

  const segments: { label: string; percent: number; isGap?: boolean }[] = [
    ...items.map((item) => ({ ...item, percent: item.percent })),
    ...(gap > 0 ? [{ label: "Gap", percent: gap, isGap: true }] : []),
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "relative rounded-2xl p-6 h-full overflow-hidden",
        "bg-[#0c0c0e]/90 backdrop-blur-xl",
        "border border-white/[0.06]"
      )}
      style={{
        boxShadow:
          "0 0 0 1px rgba(255,255,255,0.04), 0 0 40px -10px rgba(16,185,129,0.15), 0 0 60px -20px rgba(139,92,246,0.1)",
      }}
    >
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-60"
        style={{
          background:
            "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(6,182,212,0.06) 25%, rgba(139,92,246,0.08) 50%, rgba(192,132,252,0.06) 100%)",
        }}
        aria-hidden
      />

      {/* Progress bar */}
      <div className="relative flex h-2 rounded-full overflow-hidden mb-6 bg-white/5">
        {segments.map((seg, i) => (
          <motion.div
            key={seg.label + i}
            initial={{ width: 0 }}
            animate={{ width: `${seg.percent}%` }}
            transition={{ duration: 0.8, delay: 0.2 + i * 0.05, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{
              backgroundColor: seg.isGap
                ? "rgba(255,255,255,0.12)"
                : AURORA_COLORS[i % AURORA_COLORS.length],
            }}
          />
        ))}
      </div>

      {/* List */}
      <div className="relative space-y-4">
        {items.map((item, i) => (
          <div key={item.label} className="flex flex-col gap-0.5">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-light text-white tabular-nums">
                {item.percent}%
              </span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-white/60">{item.value}</span>
                {item.change && (
                  <span
                    className={cn(
                      "flex items-center gap-0.5 text-xs",
                      item.change === "up"
                        ? "text-emerald-400/90"
                        : "text-rose-400/90"
                    )}
                  >
                    {item.change === "up" ? (
                      <TrendingUp className="w-3.5 h-3.5" />
                    ) : (
                      <TrendingDown className="w-3.5 h-3.5" />
                    )}
                  </span>
                )}
              </div>
            </div>
            <span className="text-sm text-white/70">{item.label}</span>
          </div>
        ))}

        {gap > 0 && (
          <div className="flex flex-col gap-0.5 pt-2 border-t border-white/10">
            <span className="text-xl font-light text-white/50 tabular-nums">
              {gap}%
            </span>
            <span className="text-sm text-white/50">Gap / що підтягнути</span>
          </div>
        )}

        {gapInfo?.text && (
          <div className="mt-4 p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
            <p className="text-xs text-white/60 leading-relaxed">
              {gapInfo.text}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
