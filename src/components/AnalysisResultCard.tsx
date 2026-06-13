/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { StockExtractedData, AnalysisResult } from "../lib/types";
import { formatIdr, formatPercent, cn } from "../lib/utils";
import {
  TrendingUp,
  AlertTriangle,
  Play,
  Clipboard,
  Shield,
  Check,
  PlusCircle,
  FileDown,
  ChevronRight,
  TrendingDown,
} from "lucide-react";

interface AnalysisResultCardProps {
  extractedData: StockExtractedData;
  analysisResult: AnalysisResult;
  onSaveHistory?: () => void;
  onSaveWatchlist?: () => void;
  isSavedHistory?: boolean;
  isSavedWatchlist?: boolean;
}

export default function AnalysisResultCard({
  extractedData,
  analysisResult,
  onSaveHistory,
  onSaveWatchlist,
  isSavedHistory = false,
  isSavedWatchlist = false,
}: AnalysisResultCardProps) {
  const [copied, setCopied] = useState(false);

  // Export to readable text format
  const handleExportText = () => {
    const textContent = `=== ENTRYMAP V2 ANALISIS SAHAM ===
Kode Saham    : ${extractedData.stock_code || "XXXX"}
Nama Emiten   : ${extractedData.company_name || "-"}
Harga Terakhir: ${formatIdr(extractedData.last_price)} (${formatPercent(extractedData.price_change_percent)})

SKOR TOTAL    : ${analysisResult.score.total}/100
STATUS        : ${analysisResult.status}
CONFIDENCE AI : ${extractedData.ai_confidence}%

KONSENTRASI / KESIMPULAN:
${analysisResult.conclusion}

RENCANA TRADING PLAN:
- Entry Agresif : ${analysisResult.entry_aggressive}
- Entry Aman     : ${analysisResult.entry_safe}
- Stop Loss      : Rp ${analysisResult.stop_loss}
- Take Profit 1  : Rp ${analysisResult.take_profit_1}
- Take Profit 2  : Rp ${analysisResult.take_profit_2}

SKENARIO BULLISH:
${analysisResult.scenario_bullish}

SKENARIO BEARISH:
${analysisResult.scenario_bearish}

WARNING SIGNALS:
${analysisResult.warnings.length > 0 ? analysisResult.warnings.map((w, i) => `${i + 1}. ${w}`).join("\n") : "Tidak ada warning serius harian."}

DISCLAIMER:
Analisis ini hanya alat bantu pribadi, bukan ajakan beli/jual. Keputusan dan risiko investasi sepenuhnya milik pengguna (DYOR).`;

    navigator.clipboard.writeText(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* OVERVIEW SUMMARY CARD */}
      <div className="tech-card p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-slate-500">
              <span>Kode Saham</span>
              <ChevronRight className="h-3 w-3" />
              <span>IDX Indonesia</span>
            </div>
            <h2 className="text-3xl font-black text-white font-display">
              {extractedData.stock_code || "XXXX"}{" "}
              <span className="text-base font-normal text-slate-400 font-sans ml-2">
                {extractedData.company_name || ""}
              </span>
            </h2>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#64748b] block mb-1">Harga Terakhir</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black font-mono text-white">
                {formatIdr(extractedData.last_price)}
              </span>
              <span
                className={cn(
                  "text-sm font-bold font-mono",
                  (extractedData.price_change_percent || 0) >= 0 ? "text-[#22c55e]" : "text-[#ef4444]"
                )}
              >
                {formatPercent(extractedData.price_change_percent)}
              </span>
            </div>
          </div>
        </div>

        {/* CONCLUSION TEXT */}
        <div className="mt-4 rounded-lg bg-white/[0.02] border border-white/5 p-4">
          <h4 className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Kesimpulan Analisis
          </h4>
          <p className="text-sm leading-relaxed text-[#e5e7eb]">{analysisResult.conclusion}</p>
        </div>
      </div>

      {/* TRADING PLAN MATRICES */}
      <div className="grid gap-6 sm:grid-cols-2">
        {/* ENTRY STRATEGIES */}
        <div className="tech-card p-6 shadow-xl space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#22c55e] border-b border-white/5 pb-2">
            Rencana Titik Entry
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center bg-white/[0.01] border border-white/5 p-3 rounded-lg">
              <span className="text-xs uppercase tracking-wider font-bold text-slate-400">ENTRY AGRESIF</span>
              <span className="font-mono font-bold text-white text-sm">{analysisResult.entry_aggressive}</span>
            </div>
            <div className="flex justify-between items-center bg-[#22c55e]/5 border border-[#22c55e]/15 p-3 rounded-lg">
              <span className="text-xs uppercase tracking-wider font-bold text-[#22c55e]">ENTRY AMAN</span>
              <span className="font-mono font-bold text-[#22c55e] text-sm">{analysisResult.entry_safe}</span>
            </div>
          </div>
        </div>

        {/* RISK MANAGEMENT TP/SL */}
        <div className="tech-card p-6 shadow-xl space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#ef4444] border-b border-white/5 pb-2">
            Sektor Batas Risiko & Target
          </h3>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-[#ef4444]/5 border border-[#ef4444]/15 p-3 text-center">
              <span className="text-[9px] font-bold text-[#ef4444] uppercase tracking-wider block mb-1">
                STOP LOSS
              </span>
              <span className="text-sm font-bold font-mono text-white">
                Rp {analysisResult.stop_loss}
              </span>
              <span className="block text-[8px] font-mono text-slate-500 mt-0.5">
                -{((((extractedData.last_price || 0) - analysisResult.stop_loss) / (extractedData.last_price || 1)) * 100).toFixed(1)}%
              </span>
            </div>

            <div className="rounded-lg bg-green-500/5 border border-green-500/15 p-3 text-center">
              <span className="text-[9px] font-bold text-[#22c55e] uppercase tracking-wider block mb-1">
                TAKE PROFIT 1
              </span>
              <span className="text-sm font-bold font-mono text-white">
                Rp {analysisResult.take_profit_1}
              </span>
              <span className="block text-[8px] font-mono text-slate-500 mt-0.5">
                +{(((analysisResult.take_profit_1 - (extractedData.last_price || 0)) / (extractedData.last_price || 1)) * 100).toFixed(1)}%
              </span>
            </div>

            <div className="rounded-lg bg-purple-500/5 border border-purple-500/15 p-3 text-center">
              <span className="text-[9px] font-bold text-purple-400 uppercase tracking-wider block mb-1">
                TAKE PROFIT 2
              </span>
              <span className="text-sm font-bold font-mono text-white">
                Rp {analysisResult.take_profit_2}
              </span>
              <span className="block text-[8px] font-mono text-slate-500 mt-0.5">
                +{(((analysisResult.take_profit_2 - (extractedData.last_price || 0)) / (extractedData.last_price || 1)) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* DUAL SCENARIOS GRID */}
      <div className="grid gap-6 sm:grid-cols-2">
        {/* BULLISH SCENARIO */}
        <div className="tech-card border-[#22c55e]/10 bg-gradient-to-br from-[#111827] to-[#22c55e]/[0.02] p-6 shadow-xl">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#22c55e]">
            <TrendingUp className="h-4 w-4" />
            Skenario Bullish (Konfirmasi Trend)
          </div>
          <p className="text-xs leading-relaxed text-slate-300">{analysisResult.scenario_bullish}</p>
        </div>

        {/* BEARISH SCENARIO */}
        <div className="tech-card border-red-500/10 bg-gradient-to-br from-[#111827] to-red-500/[0.02] p-6 shadow-xl">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400">
            <TrendingDown className="h-4 w-4" />
            Skenario Bearish (Batal Entry / Cut Loss)
          </div>
          <p className="text-xs leading-relaxed text-slate-300">{analysisResult.scenario_bearish}</p>
        </div>
      </div>

      {/* WARNING MESSAGES */}
      {analysisResult.warnings.length > 0 && (
        <div className="rounded-lg border border-[#facc15]/10 bg-[#facc15]/[0.02] p-6 shadow-xl">
          <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            Sinyal Peringatan Risiko (Warning)
          </h4>
          <ul className="space-y-1.5 list-disc pl-5 text-xs text-slate-300">
            {analysisResult.warnings.map((warning, index) => (
              <li key={index}>{warning}</li>
            ))}
          </ul>
        </div>
      )}

      {/* DISCLAIMER BOX MOUNT */}
      <div className="rounded-lg border border-white/5 bg-slate-900/30 p-4 text-[11px] leading-relaxed text-slate-500">
        <div className="mb-1 flex items-center gap-1.5 font-bold uppercase tracking-widest text-[#94a3b8]">
          <Shield className="h-3.5 w-3.5" />
          Disclaimer Aktif
        </div>
        Analisis ini dibuat secara otomatis menggunakan model kecerdasan buatan (Gemini AI) berdasarkan interpretasi screenshot yang diunggah. Seluruh hasil bersifat edukatif dan bantu pandu saja. Keputusan bursa, baik beli maupun jual, sepenuhnya diserahkan kepada pengguna. Jangan terburu-buru, selalu gunakan analisis penyeimbang (DYOR).
      </div>

      {/* RECORD/WATCHLIST ACTION HOOKS */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          onClick={handleExportText}
          className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-all duration-200"
        >
          {copied ? <Check className="h-4 w-4 text-[#22c55e]" /> : <FileDown className="h-4 w-4" />}
          {copied ? "Berhasil Disalin!" : "Salin Teks Trading Plan"}
        </button>

        <div className="flex gap-2">
          {onSaveWatchlist && (
            <button
              onClick={onSaveWatchlist}
              disabled={isSavedWatchlist}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200",
                isSavedWatchlist
                  ? "bg-[#22c55e]/15 text-[#22c55e]"
                  : "bg-[#1e293b] hover:bg-[#334155] text-white"
              )}
            >
              {isSavedWatchlist ? <Check className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
              {isSavedWatchlist ? "Ada di Watchlist" : "Simpan ke Watchlist"}
            </button>
          )}

          {onSaveHistory && (
            <button
              onClick={onSaveHistory}
              disabled={isSavedHistory}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200",
                isSavedHistory
                  ? "bg-[#38bdf8]/15 text-[#38bdf8]"
                  : "bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-lg shadow-green-500/10"
              )}
            >
              <Clipboard className="h-4 w-4" />
              {isSavedHistory ? "Analisis Tersimpan" : "Simpan ke Riwayat"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
