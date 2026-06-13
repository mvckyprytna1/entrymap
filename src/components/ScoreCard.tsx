/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../lib/utils";
import { ShieldCheck, ShieldAlert, Award, TrendingUp } from "lucide-react";

interface ScoreCardProps {
  score: number;
  status: "Strong Watch" | "Watchlist" | "Neutral" | "High Risk" | "Avoid";
  confidence: number;
}

export default function ScoreCard({ score, status, confidence }: ScoreCardProps) {
  // Styles based on status
  const getThemeClass = () => {
    switch (status) {
      case "Strong Watch":
        return {
          textColor: "text-[#22c55e]",
          bgColor: "bg-[#22c55e]/15",
          borderColor: "border-[#22c55e]/30",
          progressColor: "bg-[#22c55e]",
          shadowGlow: "shadow-green-500/10",
          icon: ShieldCheck,
          meaning: "Sangat menarik secara teknikal & bidding, patut dipantau ketat.",
        };
      case "Watchlist":
        return {
          textColor: "text-[#22c55e]",
          bgColor: "bg-[#22c55e]/5",
          borderColor: "border-[#22c55e]/20",
          progressColor: "bg-[#10b981]",
          shadowGlow: "shadow-emerald-500/10",
          icon: ShieldCheck,
          meaning: "Trend & akumulasi positif, siapkan order antrean beli.",
        };
      case "Neutral":
        return {
          textColor: "text-[#facc15]",
          bgColor: "bg-[#facc15]/10",
          borderColor: "border-[#facc15]/20",
          progressColor: "bg-[#facc15]",
          shadowGlow: "shadow-yellow-500/10",
          icon: Award,
          meaning: "Sideways tanpa akumulasi dominan. Wait & See terlebih dahulu.",
        };
      case "High Risk":
        return {
          textColor: "text-[#f97316]",
          bgColor: "bg-[#f97316]/10",
          borderColor: "border-[#f97316]/20",
          progressColor: "bg-[#f97316]",
          shadowGlow: "shadow-orange-500/10",
          icon: ShieldAlert,
          meaning: "Tekanan jual dominan. Spekulasi silakan, wajib pasang stop loss.",
        };
      case "Avoid":
      default:
        return {
          textColor: "text-[#ef4444]",
          bgColor: "bg-[#ef4444]/15",
          borderColor: "border-[#ef4444]/30",
          progressColor: "bg-[#ef4444]",
          shadowGlow: "shadow-red-500/10",
          icon: ShieldAlert,
          meaning: "Struktur chart rusak (breakdown support) dengan resiko kerugian tinggi.",
        };
    }
  };

  const theme = getThemeClass();
  const HeroIcon = theme.icon;

  return (
    <div className={cn("tech-card p-6 shadow-xl transition-all duration-300", theme.borderColor === "border-[#22c55e]/30" ? "tech-card" : "tech-card tech-card-sky")}>
      <div className="flex flex-col items-center text-center">
        {/* SCORE CIRCLE DIAL */}
        <div className="relative mb-5 flex h-36 w-36 items-center justify-center rounded-full bg-white/[0.02] border border-white/5 shadow-inner">
          {/* Circular SVG Tracker */}
          <svg className="absolute inset-0 h-full w-full rotate-[-90deg]">
            <circle
              cx="72"
              cy="72"
              r="62"
              className="stroke-white/5 fill-transparent"
              strokeWidth="6"
            />
            <circle
              cx="72"
              cy="72"
              r="62"
              className={cn("fill-transparent transition-all duration-1000", status === "Strong Watch" ? "stroke-green-500" : status === "Watchlist" ? "stroke-emerald-400" : status === "Neutral" ? "stroke-yellow-400" : status === "High Risk" ? "stroke-orange-500" : "stroke-red-500")}
              strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 62}`}
              strokeDashoffset={`${2 * Math.PI * 62 * (1 - score / 100)}`}
              strokeLinecap="round"
            />
          </svg>

          {/* Core score text digits */}
          <div className="z-10 flex flex-col items-center">
            <span className="text-4xl font-extrabold tracking-tight text-white font-mono">{score}</span>
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mt-0.5">Total Skor</span>
          </div>
        </div>

        {/* STATUS BADGE */}
        <div className={cn("mb-3 flex items-center gap-1.5 px-3 py-1 text-xs font-bold font-mono tracking-wider uppercase border rounded border-white/5 shadow-sm", theme.bgColor, theme.textColor)}>
          <HeroIcon className="h-3.5 w-3.5" />
          {status}
        </div>

        {/* MEANING DESCRIPTOR */}
        <p className="mb-5 text-xs text-slate-300 max-w-xs leading-relaxed font-sans">{theme.meaning}</p>

        {/* METRICS ROW */}
        <div className="w-full border-t border-white/5 pt-4">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider font-semibold text-slate-500">
            <span>Confidence Analisis</span>
            <span className="font-bold text-white font-mono">{confidence}%</span>
          </div>
          <div className="mt-2 h-1 w-full rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-[#38bdf8] transition-all duration-1000"
              style={{ width: `${confidence}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
