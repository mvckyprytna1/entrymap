/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAnalyses, deleteAnalysis } from "../lib/storage";
import { HistoryItem } from "../lib/types";
import HistoryCard from "../components/HistoryCard";
import { History as HistoryIcon, Search, AlertCircle, X, SlidersHorizontal } from "lucide-react";

export default function HistoryPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    setItems(getAnalyses());
  }, []);

  const handleDelete = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    deleteAnalysis(id);
    setItems(getAnalyses());
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
  };

  // Filter & Search Logic
  const filteredItems = items.filter((item) => {
    const stockCode = (item.extractedData.stock_code || "").toLowerCase();
    const company = (item.extractedData.company_name || "").toLowerCase();
    const matchSearch =
      stockCode.includes(searchTerm.toLowerCase()) ||
      company.includes(searchTerm.toLowerCase());

    const matchStatus =
      statusFilter === "all" ||
      item.analysisResult.status.toLowerCase() === statusFilter.toLowerCase();

    return matchSearch && matchStatus;
  });

  const statuses = ["all", "Strong Watch", "Watchlist", "Neutral", "High Risk", "Avoid"];

  return (
    <div className="space-y-6 p-4 sm:p-6 text-white max-w-4xl mx-auto">
      {/* HEADER SECTION ROW */}
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
          <HistoryIcon className="h-6 w-6 text-[#22c55e]" />
          Riwayat Analisis Saham
        </h1>
        <p className="text-xs text-[#94a3b8]">
          Daftar rekam scanning emiten yang pernah Anda lakukan, tersimpan di memori browser lokal.
        </p>
      </div>

      {/* FILTER & SEARCH ROW */}
      <div className="rounded-2xl border border-white/5 bg-[#111827] p-4 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari berdasarkan kode ticker atau nama emiten (misal: BBCA)..."
              className="w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[#22c55e] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#94a3b8]" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#1e293b] px-3 py-2.5 text-xs font-semibold text-white focus:border-[#22c55e]"
            >
              <option value="all">Semua Status</option>
              <option value="Strong Watch">Strong Watch</option>
              <option value="Watchlist">Watchlist</option>
              <option value="Neutral">Neutral</option>
              <option value="High Risk">High Risk</option>
              <option value="Avoid">Avoid</option>
            </select>
          </div>
        </div>

        {/* FAST PILL TAG FILTERS */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#94a3b8] font-medium mr-2">Filter Cepat:</span>
          {statuses.map((st) => {
            const isActive = statusFilter === st;
            return (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/40"
                    : "bg-white/5 border border-transparent text-[#94a3b8] hover:bg-white/10"
                }`}
              >
                {st === "all" ? "Semua" : st}
              </button>
            );
          })}
        </div>
      </div>

      {/* RENDER LIST ROWS */}
      <div className="space-y-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => navigate(`/result?id=${item.id}`)}
            className="cursor-pointer"
          >
            <HistoryCard
              item={item}
              onView={() => navigate(`/result?id=${item.id}`)}
              onDelete={(e) => handleDelete(item.id, e)}
            />
          </div>
        ))}

        {/* EMPTY STATE */}
        {filteredItems.length === 0 && (
          <div className="rounded-2xl border border-white/5 bg-[#111827] py-12 text-center">
            <AlertCircle className="h-10 w-10 mx-auto text-[#94a3b8]/40 mb-3" />
            <h4 className="font-bold text-white text-base">Hasil pencarian kosong</h4>
            <p className="text-xs text-[#94a3b8] mt-1 max-w-xs mx-auto">
              Tidak ada riwayat analisis yang cocok dengan kriteria filter aktif saat ini.
            </p>
            {(searchTerm || statusFilter !== "all") && (
              <button
                onClick={handleClearFilters}
                className="mt-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 text-xs font-bold text-white"
              >
                Bersihkan Filter Pencarian
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
