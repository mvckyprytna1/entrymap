/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { HistoryItem } from "../lib/types";
import { formatIdr, formatPercent, cn } from "../lib/utils";
import { Calendar, Trash2, ArrowRight } from "lucide-react";

interface HistoryCardProps {
  item: HistoryItem;
  onView: () => void;
  onDelete: () => void;
}

export default function HistoryCard({ item, onView, onDelete }: HistoryCardProps) {
  const { stock_code, company_name, last_price, price_change_percent } = item.extractedData;
  const { total } = item.analysisResult.score;
  const status = item.analysisResult.status;

  // Status color codes
  const getStatusColor = () => {
    switch (status) {
      case "Strong Watch":
        return "text-[#22c55e] bg-[#22c55e]/15 border-[#22c55e]/30";
      case "Watchlist":
        return "text-[#22c55e] bg-[#22c55e]/5 border-[#22c55e]/20";
      case "Neutral":
        return "text-[#facc15] bg-[#facc15]/10 border-[#facc15]/20";
      case "High Risk":
        return "text-[#f97316] bg-[#f97316]/10 border-[#f97316]/20";
      case "Avoid":
      default:
        return "text-[#ef4444] bg-[#ef4444]/15 border-[#ef4444]/30";
    }
  };

  const getScoreColor = () => {
    if (total >= 85) return "text-[#22c55e]";
    if (total >= 70) return "text-emerald-400";
    if (total >= 55) return "text-yellow-400";
    if (total >= 40) return "text-orange-400";
    return "text-red-400";
  };

  const formattedDate = new Date(item.createdAt).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="group rounded-2xl border border-white/5 bg-[#111827] p-5 shadow-lg transition-all duration-300 hover:border-white/15 hover:bg-[#111827]/80">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* INNER STOCK ROW */}
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-lg font-black text-white group-hover:bg-[#22c55e]/10 group-hover:text-[#22c55e] transition-colors duration-200">
            {stock_code || "XXXX"}
          </div>
          <div>
            <h4 className="font-extrabold text-white text-base leading-tight">
              {stock_code || "XXXX"}
            </h4>
            <span className="text-xs text-[#94a3b8] block max-w-[200px] truncate">
              {company_name || "Tanpa Nama Emiten"}
            </span>
          </div>
        </div>

        {/* MARKET PRICES */}
        <div className="grid grid-cols-2 gap-4 sm:flex sm:items-center sm:gap-6">
          <div>
            <span className="text-[10px] text-[#94a3b8] block uppercase font-medium">Harga</span>
            <span className="font-bold text-white text-sm">{formatIdr(last_price)}</span>
            <span
              className={cn(
                "block text-[10px] font-bold",
                (price_change_percent || 0) >= 0 ? "text-[#22c55e]" : "text-[#ef4444]"
              )}
            >
              {formatPercent(price_change_percent)}
            </span>
          </div>

          <div>
            <span className="text-[10px] text-[#94a3b8] block uppercase font-medium">Skor Total</span>
            <span className={cn("text-lg font-black block leading-tight", getScoreColor())}>
              {total}
              <span className="text-[10px] text-[#94a3b8] font-normal font-sans">/100</span>
            </span>
            <span className={cn("rounded px-1.5 py-0.5 text-[9px] font-bold uppercase", getStatusColor())}>
              {status}
            </span>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center justify-between border-t border-white/5 pt-3 sm:border-t-0 sm:pt-0 gap-3">
          <span className="flex items-center gap-1 text-[11px] text-[#94a3b8]">
            <Calendar className="h-3.5 w-3.5" />
            {formattedDate}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={onDelete}
              className="rounded-lg bg-red-500/10 p-2 text-red-400 opacity-60 transition-all duration-200 hover:bg-red-500/20 hover:opacity-100"
              title="Hapus"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              onClick={onView}
              className="flex items-center gap-1.5 rounded-lg bg-[#22c55e]/10 px-3 py-2 text-xs font-bold text-[#22c55e] transition-all duration-200 hover:bg-[#22c55e]/20"
            >
              Ubah Data
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
