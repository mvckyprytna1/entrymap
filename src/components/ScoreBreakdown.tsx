/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AnalysisScore } from "../lib/types";
import { Gauge, BookOpen, Layers, BarChart2, TrendingUp, HelpCircle } from "lucide-react";

interface ScoreBreakdownProps {
  score: AnalysisScore;
}

export default function ScoreBreakdown({ score }: ScoreBreakdownProps) {
  const categories = [
    {
      label: "Momentum Harga",
      points: score.momentum,
      max: 20,
      icon: TrendingUp,
      color: "bg-green-500",
      description: "Berdasarkan kondisi visual struktur chart & breakout.",
    },
    {
      label: "Orderbook Pressure",
      points: score.orderbook,
      max: 20,
      icon: Layers,
      color: "bg-sky-500",
      description: "Rasio akumulasi Bid lot vs Penawaran Ask/Offer lot.",
    },
    {
      label: "Running Trade",
      points: score.running_trade,
      max: 20,
      icon: Gauge,
      color: "bg-emerald-500",
      description: "Aktivitas transaksi dominan instan (HAKA vs HAKI).",
    },
    {
      label: "Volume & Aktivitas",
      points: score.volume_activity,
      max: 15,
      icon: BarChart2,
      color: "bg-yellow-500",
      description: "Estimasi keramaian transaksi berdasarkan frekuensi.",
    },
    {
      label: "Support & Resistance",
      points: score.support_resistance,
      max: 15,
      icon: BookOpen,
      color: "bg-purple-500",
      description: "Rasio jarak harga terkini terhadap batas support terkuat harian.",
    },
    {
      label: "Risk / Reward Ratio",
      points: score.risk_reward,
      max: 10,
      icon: HelpCircle,
      color: "bg-pink-500",
      description: "Keunggulan nilai mitigasi resiko kerugian terhadap take profit.",
    },
  ];

  return (
    <div className="tech-card p-6 shadow-xl">
      <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#94a3b8]">Rincian Metrik Teknis</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const pct = (cat.points / cat.max) * 100;
          return (
            <div key={cat.label} className="rounded-lg border border-white/5 bg-slate-900/40 p-4 transition-all duration-200 hover:border-white/10">
              <div className="mb-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-400">
                  <Icon className="h-4 w-4" />
                  <span className="text-xs font-medium">{cat.label}</span>
                </div>
                <span className="text-xs font-mono font-bold text-white">
                  {cat.points}/{cat.max}
                </span>
              </div>

              {/* Progress Level Bar */}
              <div className="mb-2 h-1 w-full bg-slate-800">
                <div
                  className={`h-full ${cat.color} transition-all duration-1000`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <p className="text-[10px] leading-relaxed text-slate-500">{cat.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
