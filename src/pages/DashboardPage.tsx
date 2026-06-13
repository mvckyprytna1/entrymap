/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAnalyses, getWatchlists, deleteAnalysis } from "../lib/storage";
import { HistoryItem, WatchlistItem } from "../lib/types";
import { formatIdr, formatPercent, cn } from "../lib/utils";
import {
  TrendingUp,
  LayoutDashboard,
  Search,
  History,
  FileCheck2,
  Trash2,
  Award,
  BookOpen,
  ArrowRight,
  Shield,
  Star,
  CheckCircle2,
} from "lucide-react";
import HistoryCard from "../components/HistoryCard";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [analyses, setAnalyses] = useState<HistoryItem[]>([]);
  const [watchlists, setWatchlists] = useState<WatchlistItem[]>([]);

  useEffect(() => {
    setAnalyses(getAnalyses());
    setWatchlists(getWatchlists());
  }, []);

  const handleDeleteHistory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteAnalysis(id);
    setAnalyses(getAnalyses());
  };

  // Math metrics
  const totalAnalyses = analyses.length;
  const totalWatchlists = watchlists.length;

  const averageScore = totalAnalyses > 0
    ? Math.round(analyses.reduce((acc, curr) => acc + curr.analysisResult.score.total, 0) / totalAnalyses)
    : 0;

  const strongWatchCount = analyses.filter(item => item.analysisResult.status === "Strong Watch").length;

  return (
    <div className="space-y-8 text-white p-4 sm:p-6">
      {/* DASHBOARD HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-2">
            <LayoutDashboard className="h-6 w-6 text-[#22c55e]" />
            Dashboard Portofolio
          </h1>
          <p className="text-xs text-[#94a3b8]">
            Rangkuman kinerja, daftar pantau bursa, dan histori pemindaian visual trading plan Anda.
          </p>
        </div>
        <Link
          to="/analyze"
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#22c55e] to-[#16a34a] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-green-500/20 hover:scale-[1.01] hover:brightness-110 active:scale-95 transition-all duration-200"
        >
          <Search className="h-4 w-4" />
          Analisis Screenshot Baru
        </Link>
      </div>

      {/* STRATEGIC INDEX METRIC WIDGET GRID */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* STAT 1 */}
        <div className="tech-card p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Total Analisis
            </span>
            <div className="rounded border border-white/5 bg-white/5 p-1.5 text-[#22c55e]">
              <History className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black font-mono text-white">{totalAnalyses}</span>
            <span className="block text-[10px] text-slate-500 mt-1">Screenshot dipindai harian</span>
          </div>
        </div>

        {/* STAT 2 */}
        <div className="tech-card tech-card-sky p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Watchlist Aktif
            </span>
            <div className="rounded border border-white/5 bg-white/5 p-1.5 text-[#38bdf8]">
              <Star className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black font-mono text-white">{totalWatchlists}</span>
            <span className="block text-[10px] text-slate-500 mt-1">Saham dipantau di watchlist</span>
          </div>
        </div>

        {/* STAT 3 */}
        <div className="tech-card p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Rata-Rata Skor
            </span>
            <div className="rounded border border-white/5 bg-white/5 p-1.5 text-yellow-400">
              <Award className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black font-mono text-white">{averageScore}</span>
            <span className="block text-[10px] text-slate-500 mt-1">Nilai momentum rata-rata</span>
          </div>
        </div>

        {/* STAT 4 */}
        <div className="tech-card tech-card-sky p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Strong Watch
            </span>
            <div className="rounded border border-white/5 bg-white/5 p-1.5 text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black font-mono text-white">{strongWatchCount}</span>
            <span className="block text-[10px] text-slate-500 mt-1">Skor tertinggi (&gt;=85)</span>
          </div>
        </div>
      </div>

      {/* MAIN TWO-COLUMN DASHBOARD */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* LEFT/MID: LATEST ANALYSIS (Vite Router links to result layout) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">Analisis Terbaru</h3>
            {totalAnalyses > 5 && (
              <Link to="/history" className="text-xs font-semibold text-[#22c55e] hover:underline flex items-center gap-1 uppercase tracking-wider font-mono">
                Lihat Semua
                <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>

          <div className="space-y-4">
            {analyses.slice(0, 5).map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/result?id=${item.id}`)}
                className="cursor-pointer"
              >
                <HistoryCard
                  item={item}
                  onView={() => navigate(`/result?id=${item.id}`)}
                  onDelete={(e) => handleDeleteHistory(item.id, e)}
                />
              </div>
            ))}

            {totalAnalyses === 0 && (
              <div className="tech-card p-8 text-center">
                <FileCheck2 className="h-10 w-10 mx-auto text-[#94a3b8]/40 mb-3" />
                <h4 className="font-bold text-white text-base">Belum ada analisis visual</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                  Unggah tangkapan layar (screenshot) RTI, Stockbit, atau IPOT Anda untuk memulai pemindaian bursa dengan AI.
                </p>
                <Link
                  to="/analyze"
                  className="mt-4 inline-flex items-center gap-1.5 rounded bg-[#22c55e] hover:bg-[#16a34a] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0f172a] shadow-md shadow-green-500/10"
                >
                  <Search className="h-3.5 w-3.5" />
                  Pindai Sekarang
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: MINI WATCHLIST PORTAL */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">Watchlist Aktif</h3>
            <Link to="/watchlist" className="text-xs font-semibold text-[#22c55e] hover:underline flex items-center gap-1 uppercase tracking-wider font-mono">
              Watchlist Detail
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="tech-card p-5 space-y-4">
            {watchlists.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0 last:pb-0"
              >
                <div>
                  <span className="font-black text-white text-sm block font-mono">{item.stock_code}</span>
                  <span className="text-[10px] text-slate-400 font-mono">Entry: {item.entry_plan}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-xs text-emerald-400 block font-mono">{formatIdr(item.last_price)}</span>
                  <span className="text-[9px] text-[#ef4444] font-bold block font-mono">SL: Rp {item.stop_loss}</span>
                </div>
              </div>
            ))}

            {totalWatchlists === 0 && (
              <div className="py-6 text-center">
                <p className="text-xs text-slate-400 italic">Watchlist Anda masih kosong.</p>
                <p className="text-[10px] text-slate-500 mt-1">
                  Tambahkan saham ke daftar pantau setelah melakukan scanning screenshot.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RE-USABLE DISCLAIMER BAR */}
      <div className="rounded-xl border border-white/5 bg-white/5 p-4 text-[11px] leading-relaxed text-[#94a3b8]">
        <div className="mb-1 flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#94a3b8]">
          <Shield className="h-3.5 w-3.5" />
          DISCLAIMER JAGA
        </div>
        Aplikasi web **EntryMap V2** adalah sistem kalkulasi teknikal & bid-ask ratio mandiri. Riwayat portofolio ini disimpan di memori peramban (Lokal). Silakan pantau rasio risiko-imbalan secara bijak.
      </div>
    </div>
  );
}
