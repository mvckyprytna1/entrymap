/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getAnalyses, saveWatchlist, getWatchlists, deleteAnalysis } from "../lib/storage";
import { HistoryItem } from "../lib/types";
import ScoreCard from "../components/ScoreCard";
import ScoreBreakdown from "../components/ScoreBreakdown";
import AnalysisResultCard from "../components/AnalysisResultCard";
import { ArrowLeft, Star, FileText, CheckCircle2, AlertTriangle, PlusCircle, X } from "lucide-react";
import DisclaimerBox from "../components/DisclaimerBox";

export default function ResultPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Parse ID from url
  const query = new URLSearchParams(location.search);
  const scanId = query.get("id");

  const [scanItem, setScanItem] = useState<HistoryItem | null>(null);
  const [isSavedWatchlist, setIsSavedWatchlist] = useState(false);
  const [showWatchlistModal, setShowWatchlistModal] = useState(false);
  const [watchlistNotes, setWatchlistNotes] = useState("");

  const loadScanAndCheck = () => {
    if (!scanId) return;
    const historyList = getAnalyses();
    const item = historyList.find((h) => h.id === scanId);
    if (item) {
      setScanItem(item);

      // Check if already in watchlist
      const watchlists = getWatchlists();
      const exists = watchlists.some(
        (w) => w.stock_code === item.extractedData.stock_code
      );
      setIsSavedWatchlist(exists);
    }
  };

  useEffect(() => {
    loadScanAndCheck();
  }, [scanId]);

  const handleSaveToWatchlist = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!scanItem) return;

    saveWatchlist({
      stock_code: scanItem.extractedData.stock_code || "XXXX",
      last_price: scanItem.extractedData.last_price || 0,
      entry_plan: scanItem.analysisResult.entry_safe,
      stop_loss: scanItem.analysisResult.stop_loss,
      take_profit: `TP1: ${scanItem.analysisResult.take_profit_1}, TP2: ${scanItem.analysisResult.take_profit_2}`,
      notes: watchlistNotes || "Ditambahkan dari scan AI screenshot",
    });

    setIsSavedWatchlist(true);
    setShowWatchlistModal(false);
    setWatchlistNotes("");
  };

  const handleRemoveScan = () => {
    if (!scanId) return;
    deleteAnalysis(scanId);
    navigate("/dashboard");
  };

  if (!scanItem) {
    return (
      <div className="space-y-6 p-6 text-center text-white max-w-sm mx-auto">
        <AlertTriangle className="h-12 w-12 mx-auto text-[#facc15] mb-2 animate-bounce" />
        <h2 className="text-xl font-bold">Hasil Analisis Tidak Ditemukan</h2>
        <p className="text-xs text-[#94a3b8]">
          ID bursa tidak terdaftar atau telah dihapus dari riwayat lokal PC/HP Anda.
        </p>
        <button
          onClick={() => navigate("/analyze")}
          className="w-full rounded-xl bg-[#22c55e] py-2.5 text-xs font-bold text-white shadow-md shadow-green-500/10"
        >
          Mulai Analisis Baru
        </button>
      </div>
    );
  }

  const { extractedData, analysisResult } = scanItem;

  return (
    <div className="space-y-6 p-4 sm:p-6 text-white max-w-7xl mx-auto">
      {/* HEADER SECTION ROW */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="rounded-lg bg-white/5 p-2 text-[#94a3b8] hover:bg-white/10 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
              <FileText className="h-6 w-6 text-[#22c55e]" />
              Kalkulator Hasil Analisis
            </h1>
            <p className="text-xs text-[#94a3b8]">
              Scorecard final, review bobot rasio bursa, serta kesimpulan saran strategi trading.
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate("/analyze")}
          className="rounded-xl border border-white/10 bg-[#1e293b] hover:bg-[#334155] px-4 py-2 text-xs font-bold"
        >
          Analisis Saham Baru
        </button>
      </div>

      {/* THREE PANELS RESPONSIVE LAYOUT */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* LEFT COLUMN: SCORE BOX AND METRIC BREAKDOWN */}
        <div className="lg:col-span-1 space-y-6">
          <ScoreCard
            score={analysisResult.score.total}
            status={analysisResult.status}
            confidence={extractedData.ai_confidence}
          />
          <DisclaimerBox />
        </div>

        {/* RIGHT COLUMN: DETAILED REPORT AND ACTION FORM */}
        <div className="lg:col-span-2 space-y-6">
          <ScoreBreakdown score={analysisResult.score} />
          <AnalysisResultCard
            extractedData={extractedData}
            analysisResult={analysisResult}
            isSavedHistory={true} // Autosaved to history on compute
            isSavedWatchlist={isSavedWatchlist}
            onSaveWatchlist={() => setShowWatchlistModal(true)}
          />
        </div>
      </div>

      {/* SAVE WATCHLIST NOTES OVERLAY MODAL */}
      {showWatchlistModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111827] p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="mb-4 flex items-center justify-between border-b border-white/5 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Star className="h-4 w-4 text-[#facc15] fill-[#facc15]" />
                Tambahkan Sinyal Pantau
              </h3>
              <button
                onClick={() => setShowWatchlistModal(false)}
                className="text-[#94a3b8] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveToWatchlist} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs text-[#94a3b8]">Kode Saham</label>
                <input
                  type="text"
                  disabled
                  value={extractedData.stock_code || ""}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-bold text-white opacity-80"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#94a3b8]">Rencana Pembelian (Entry)</label>
                <input
                  type="text"
                  disabled
                  value={analysisResult.entry_safe}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white opacity-80"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#94a3b8]">Catatan Pribadi / Plan Skenario</label>
                <textarea
                  rows={3}
                  value={watchlistNotes}
                  onChange={(e) => setWatchlistNotes(e.target.value)}
                  placeholder="misal: Tunggu RSI oversold, beli bertahap modal dingin, target swing trading 2 minggu"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white focus:border-[#22c55e] focus:outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowWatchlistModal(false)}
                  className="flex-1 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 py-2.5 text-xs font-bold text-[#94a3b8]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] py-2.5 text-xs font-bold text-white shadow-lg shadow-green-500/10"
                >
                  Simpan Watchlist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
