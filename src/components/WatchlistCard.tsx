/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { WatchlistItem } from "../lib/types";
import { formatIdr } from "../lib/utils";
import { Trash2, AlertCircle, Share2, Clipboard } from "lucide-react";

interface WatchlistCardProps {
  item: WatchlistItem;
  onDelete: () => void;
}

export default function WatchlistCard({ item, onDelete }: WatchlistCardProps) {
  return (
    <div className="group rounded-2xl border border-white/5 bg-[#111827] p-5 shadow-lg transition-all duration-300 hover:border-white/10 hover:bg-[#111827]/80">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* LEFT COLUMN: STOCK TICKER */}
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#22c55e]/10 to-[#10b981]/10 text-base font-extrabold text-[#22c55e]">
            {item.stock_code}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-lg font-black text-white">{item.stock_code}</h4>
              <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-[#94a3b8]">
                Masuk: {formatIdr(item.last_price)}
              </span>
            </div>
            {item.notes ? (
              <p className="mt-1 text-xs text-[#94a3b8] max-w-sm italic">
                &ldquo;{item.notes}&rdquo;
              </p>
            ) : (
              <p className="mt-1 text-xs text-[#94a3b8]/50 italic">Tidak ada catatan ditambahkan.</p>
            )}
          </div>
        </div>

        {/* MIDDLE COLUMN: TRADING TRICKS */}
        <div className="grid grid-cols-3 gap-3 border-t border-b border-white/5 py-4 md:border-0 md:py-0 md:flex md:items-center md:gap-6">
          <div className="text-left md:text-center">
            <span className="text-[10px] text-[#94a3b8] uppercase font-bold tracking-wider block">
              Batas Entry
            </span>
            <span className="text-xs font-semibold text-[#22c55e] block max-w-[120px] truncate">
              {item.entry_plan}
            </span>
          </div>

          <div className="text-left md:text-center">
            <span className="text-[10px] text-[#94a3b8] uppercase font-bold tracking-wider block">
              Stop Loss (SL)
            </span>
            <span className="text-xs font-bold text-red-400 block">
              {formatIdr(item.stop_loss)}
            </span>
          </div>

          <div className="text-left md:text-center">
            <span className="text-[10px] text-[#94a3b8] uppercase font-bold tracking-wider block">
              Target (TP)
            </span>
            <span className="text-xs font-bold text-sky-400 block max-w-[100px] truncate">
              {item.take_profit}
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: ACTIONS */}
        <div className="flex items-center justify-between gap-3 md:justify-end">
          <span className="text-[10px] text-[#94a3b8]">
            Ditambahkan: {new Date(item.createdAt).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
            })}
          </span>

          <button
            onClick={onDelete}
            className="flex items-center gap-1 rounded-lg bg-red-500/10 p-2.5 text-xs font-bold text-red-400 opacity-60 hover:opacity-100 hover:bg-red-500/20 transition-all duration-200"
            title="Hapus dari Watchlist"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
