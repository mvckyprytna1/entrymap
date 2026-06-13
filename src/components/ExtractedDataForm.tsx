/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { StockExtractedData } from "../lib/types";
import { Edit3, CheckCircle2, AlertTriangle, Database } from "lucide-react";

interface ExtractedDataFormProps {
  data: StockExtractedData;
  onChange: (updated: StockExtractedData) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export default function ExtractedDataForm({
  data,
  onChange,
  onSubmit,
  isSubmitting,
}: ExtractedDataFormProps) {

  const handleFieldChange = (key: keyof StockExtractedData, value: any) => {
    let parsedValue = value;
    if (typeof data[key] === "number" && value !== "") {
      const parsed = parseFloat(value);
      parsedValue = isNaN(parsed) ? null : parsed;
    } else if (value === "") {
      parsedValue = null;
    }

    onChange({
      ...data,
      [key]: parsedValue,
    });
  };

  const handleArrayChange = (key: "visual_notes" | "missing_fields", index: number, value: string) => {
    const updatedArray = [...data[key]];
    updatedArray[index] = value;
    onChange({
      ...data,
      [key]: updatedArray,
    });
  };

  const addArrayItem = (key: "visual_notes" | "missing_fields") => {
    onChange({
      ...data,
      [key]: [...data[key], ""],
    });
  };

  const removeArrayItem = (key: "visual_notes" | "missing_fields", index: number) => {
    const updatedArray = data[key].filter((_, idx) => idx !== index);
    onChange({
      ...data,
      [key]: updatedArray,
    });
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111827] p-6 shadow-xl">
      {/* HEADER */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-[#22c55e]">
            <CheckCircle2 className="h-4 w-4" />
            AI Pembacaan Berhasil
          </div>
          <h3 className="text-lg font-bold text-white">Review & Koreksi Hasil Ekstraksi</h3>
          <p className="text-xs text-[#94a3b8]">
            Perbaiki data di bawah jika ada bagian screenshot yang salah diidentifikasi oleh AI sebelum melakukan kalkulasi score final.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-1.5 text-xs text-white">
          <Database className="h-3.5 w-3.5 text-[#38bdf8]" />
          Confidence AI: <span className="font-bold text-[#38bdf8]">{data.ai_confidence}%</span>
        </div>
      </div>

      <div className="space-y-6">
        {/* SECTION 1: INFORMASI EMITEN */}
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#94a3b8]">1. Profil Emiten & Harga Terkini</h4>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Kode Saham (Ticker)</label>
              <input
                type="text"
                value={data.stock_code || ""}
                onChange={(e) => handleFieldChange("stock_code", e.target.value.toUpperCase())}
                placeholder="misal: BBCA"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Nama Perusahaan</label>
              <input
                type="text"
                value={data.company_name || ""}
                onChange={(e) => handleFieldChange("company_name", e.target.value)}
                placeholder="misal: Bank Central Asia"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Harga Terakhir (Last Price)</label>
              <input
                type="number"
                value={data.last_price || ""}
                onChange={(e) => handleFieldChange("last_price", e.target.value)}
                placeholder="misal: 9500"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Perubahan Harga Persen (%)</label>
              <input
                type="number"
                step="0.01"
                value={data.price_change_percent || ""}
                onChange={(e) => handleFieldChange("price_change_percent", e.target.value)}
                placeholder="misal: 1.25"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 2: DATAS OHLC */}
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#94a3b8]">2. Rentang Harga Harian (OHLC)</h4>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Harga Open (Pembuka)</label>
              <input
                type="number"
                value={data.open_price || ""}
                onChange={(e) => handleFieldChange("open_price", e.target.value)}
                placeholder="Open"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Harga High (Tertinggi)</label>
              <input
                type="number"
                value={data.high_price || ""}
                onChange={(e) => handleFieldChange("high_price", e.target.value)}
                placeholder="High"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Harga Low (Terendah)</label>
              <input
                type="number"
                value={data.low_price || ""}
                onChange={(e) => handleFieldChange("low_price", e.target.value)}
                placeholder="Low"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Previous Close (Tutup Kemarin)</label>
              <input
                type="number"
                value={data.previous_close || ""}
                onChange={(e) => handleFieldChange("previous_close", e.target.value)}
                placeholder="Prev Close"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: AKTIVITAS TRANSAKSI */}
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#94a3b8]">3. Volume & Aktivitas Transaksi</h4>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Volume Transaksi (Lot)</label>
              <input
                type="number"
                value={data.volume || ""}
                onChange={(e) => handleFieldChange("volume", e.target.value)}
                placeholder="Volume dalam LOT"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Value Transaksi (Rupiah)</label>
              <input
                type="number"
                value={data.value || ""}
                onChange={(e) => handleFieldChange("value", e.target.value)}
                placeholder="Value Rupiah"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Frequency (Kali)</label>
              <input
                type="number"
                value={data.frequency || ""}
                onChange={(e) => handleFieldChange("frequency", e.target.value)}
                placeholder="Frekuensi bursa"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 4: KEKUATAN ORDERBOOK */}
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#94a3b8]">4. Rasio Orderbook Bid/Ask</h4>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Top Bid Price</label>
              <input
                type="number"
                value={data.top_bid_price || ""}
                onChange={(e) => handleFieldChange("top_bid_price", e.target.value)}
                placeholder="Top Bid Harga"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Top Ask Price</label>
              <input
                type="number"
                value={data.top_ask_price || ""}
                onChange={(e) => handleFieldChange("top_ask_price", e.target.value)}
                placeholder="Top Ask Harga"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Total Bid Volume (Lot)</label>
              <input
                type="number"
                value={data.total_bid_lot || ""}
                onChange={(e) => handleFieldChange("total_bid_lot", e.target.value)}
                placeholder="Bid Lot akumulasi"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Total Ask Volume (Lot)</label>
              <input
                type="number"
                value={data.total_ask_lot || ""}
                onChange={(e) => handleFieldChange("total_ask_lot", e.target.value)}
                placeholder="Ask Lot akumulasi"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 5: TECHNICAL SIGNALS AND TRENDS */}
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#94a3b8]">5. Kondisi Real-Time & Struktur Chart</h4>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Kondisi Chart</label>
              <select
                value={data.chart_condition}
                onChange={(e) => handleFieldChange("chart_condition", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#1e293b] px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              >
                <option value="breakout">Breakout (Bullish)</option>
                <option value="uptrend">Uptrend (Bullish)</option>
                <option value="pullback">Pullback (Bullish)</option>
                <option value="sideways">Sideways (Neutral)</option>
                <option value="rejection">Rejection (Bearish Bias)</option>
                <option value="downtrend">Downtrend (Bearish)</option>
                <option value="breakdown">Breakdown (Bearish)</option>
                <option value="unknown">Unknown</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Running Trade Dominan</label>
              <select
                value={data.running_trade_status}
                onChange={(e) => handleFieldChange("running_trade_status", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#1e293b] px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              >
                <option value="bullish">Bullish (Banyak Buy Hajar Kanan)</option>
                <option value="neutral">Neutral (Seimbang)</option>
                <option value="bearish">Bearish (Banyak Sell Hajar Kiri)</option>
                <option value="unknown">Unknown</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Nearest Support Area</label>
              <input
                type="number"
                value={data.nearest_support || ""}
                onChange={(e) => handleFieldChange("nearest_support", e.target.value)}
                placeholder="Support visual"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#94a3b8]">Nearest Resistance Area</label>
              <input
                type="number"
                value={data.nearest_resistance || ""}
                onChange={(e) => handleFieldChange("nearest_resistance", e.target.value)}
                placeholder="Resistance visual"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-[#22c55e] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 6: NOTES */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#94a3b8]">6. Catatan Visual AI</h4>
            <button
              type="button"
              onClick={() => addArrayItem("visual_notes")}
              className="text-xs font-semibold text-[#22c55e] hover:underline"
            >
              + Tambah Catatan
            </button>
          </div>
          <div className="space-y-2">
            {data.visual_notes.map((note, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={note}
                  onChange={(e) => handleArrayChange("visual_notes", idx, e.target.value)}
                  className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white focus:border-[#22c55e] focus:outline-none"
                  placeholder="Tambahkan catatan visual emiten..."
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem("visual_notes", idx)}
                  className="rounded bg-red-500/10 p-1.5 text-xs text-red-400 hover:bg-red-500/20"
                >
                  Hapus
                </button>
              </div>
            ))}
            {data.visual_notes.length === 0 && (
              <p className="text-xs text-[#94a3b8] italic">Tidak ada catatan visual penting.</p>
            )}
          </div>
        </div>

        {/* DIALOG WARNING */}
        {data.missing_fields.length > 0 && (
          <div className="rounded-xl border border-[#facc15]/20 bg-[#facc15]/5 p-4 text-xs text-[#facc15]">
            <div className="mb-1 flex items-center gap-2 font-bold uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              Field Tidak Terdeteksi oleh AI ({data.missing_fields.length})
            </div>
            <p className="mb-2 text-[#e5e7eb]">
              AI tidak berhasil mendeteksi beberapa informasi dari screenshot ini. Anda dianjurkan untuk mengisinya secara manual agar scoring lebih presisi:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {data.missing_fields.map((field) => (
                <span key={field} className="rounded-md bg-black/30 px-2 py-0.5 text-[11px] text-[#facc15] font-semibold">
                  {field}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ACTION BUTTON */}
        <div className="pt-4">
          <button
            onClick={onSubmit}
            disabled={isSubmitting || !data.stock_code}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#22c55e] to-[#16a34a] px-5 py-3 text-base font-bold text-white transition-all duration-300 shadow-lg shadow-green-500/20 hover:scale-[1.01] hover:brightness-110 active:scale-95 disabled:scale-100 disabled:opacity-50 disabled:brightness-100"
          >
            <Edit3 className="h-5 w-5" />
            {isSubmitting ? "Mengkalkulasi Analisis..." : "Analisis Sekarang & Generate Trading Plan"}
          </button>
          {!data.stock_code && (
            <p className="mt-1.5 text-center text-[11px] text-[#ef4444] font-semibold">
              * Kode ticker saham harus diset sebelum melanjutkan analisis bursa.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
