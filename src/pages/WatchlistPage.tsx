/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getWatchlists, deleteWatchlist } from "../lib/storage";
import { WatchlistItem } from "../lib/types";
import WatchlistCard from "../components/WatchlistCard";
import { TrendingUp, FolderOpen, Search, AlertCircle, Plus } from "lucide-react";

export default function WatchlistPage() {
  const [watchlists, setWatchlists] = useState<WatchlistItem[]>([]);

  useEffect(() => {
    setWatchlists(getWatchlists());
  }, []);

  const handleDelete = (id: string) => {
    deleteWatchlist(id);
    setWatchlists(getWatchlists());
  };

  return (
    <div className="space-y-6 p-4 sm:p-6 text-white max-w-4xl mx-auto">
      {/* HEADER SECTION ROW */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-[#22c55e]" />
            Daftar Pantau (Watchlist)
          </h1>
          <p className="text-xs text-[#94a3b8]">
            Kumpulan entri pantauan bursa saham aktif Anda lengkap dengan level beli, target profit, dan stop-loss.
          </p>
        </div>
        <Link
          to="/analyze"
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#22c55e] to-[#16a34a] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-green-500/20"
        >
          <Plus className="h-4 w-4" />
          Tambah Pantauan
        </Link>
      </div>

      {/* RENDER LIST ROWS */}
      <div className="grid gap-4">
        {watchlists.map((item) => (
          <WatchlistCard
            key={item.id}
            item={item}
            onDelete={() => handleDelete(item.id)}
          />
        ))}

        {/* EMPTY STATE */}
        {watchlists.length === 0 && (
          <div className="rounded-2xl border border-white/5 bg-[#111827] py-16 text-center">
            <FolderOpen className="h-10 w-10 mx-auto text-[#94a3b8]/40 mb-3" />
            <h4 className="font-bold text-white text-base">Watchlist kosong</h4>
            <p className="text-xs text-[#94a3b8] mt-1 max-w-xs mx-auto leading-relaxed">
              Belum ada emiten saham yang ditambahkan ke bursa watchlist Anda. Silakan unggah screenshot di halaman analisis serta klik tombol &ldquo;Simpan ke Watchlist&rdquo;.
            </p>
            <Link
              to="/analyze"
              className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[#22c55e] px-4 py-2 text-xs font-bold text-white"
            >
              <Search className="h-4 w-4" />
              Mulai Scanning AI harian
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
