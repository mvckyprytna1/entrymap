/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UploadBox from "../components/UploadBox";
import ImagePreview from "../components/ImagePreview";
import ExtractedDataForm from "../components/ExtractedDataForm";
import LoadingAI from "../components/LoadingAI";
import { StockExtractedData } from "../lib/types";
import { saveAnalysis } from "../lib/storage";
import { calculateAnalysis } from "../lib/scoring";
import { AlertCircle, FileSearch, ArrowLeft, RefreshCw } from "lucide-react";

export default function AnalyzePage() {
  const navigate = useNavigate();
  const [image, setImage] = useState<string | null>(null);
  const [mime, setMime] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Once AI responds, populate this editable draft state
  const [formData, setFormData] = useState<StockExtractedData | null>(null);

  // File selected handler
  const handleFileSelect = async (base64: string, mimeType: string) => {
    setImage(base64);
    setMime(mimeType);
    setErrorMsg(null);
    setFormData(null);

    // Call API Route
    setIsLoading(true);
    try {
      const response = await fetch("/api/analyze-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageBase64: base64,
          mimeType,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Gagal memproses screenshot dengan AI.");
      }

      setFormData(result as StockExtractedData);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(
        err.message ||
        "AI belum berhasil membaca screenshot ini. Coba gunakan gambar yang lebih jelas atau isi data secara manual."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearImage = () => {
    setImage(null);
    setMime(null);
    setFormData(null);
    setErrorMsg(null);
  };

  const handleFormSubmit = () => {
    if (!formData) return;

    // 1. Calculate scores and targets
    const analysisResult = calculateAnalysis(formData);

    // 2. Persist to local history
    const savedItem = saveAnalysis({
      extractedData: formData,
      analysisResult,
      imagePreview: image, // Store base64 optional for persistence
    });

    // 3. Route to result screen
    navigate(`/result?id=${savedItem.id}`);
  };

  return (
    <div className="space-y-8 p-4 sm:p-6 text-white max-w-4xl mx-auto">
      {/* HEADER ROW */}
      <div className="flex items-center gap-3 border-b border-white/5 pb-5">
        <button
          onClick={() => navigate("/")}
          className="rounded-lg bg-white/5 p-2 text-[#94a3b8] hover:bg-white/10 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <FileSearch className="h-6 w-6 text-[#22c55e]" />
            Analisis Screenshot Saham
          </h1>
          <p className="text-xs text-[#94a3b8]">
            Unggah gambar antrean Orderbook RTI, chart Stockbit, portofolio Ajaib/IPOT Anda.
          </p>
        </div>
      </div>

      {/* ERROR MESSAGE NOTIFICATION */}
      {errorMsg && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-xs text-red-400">
          <div className="mb-1 flex items-center gap-2 font-bold uppercase tracking-wider">
            <AlertCircle className="h-4 w-4" />
            Kesalahan Pembacaan AI
          </div>
          <p className="text-white/80 mb-3">{errorMsg}</p>
          <div className="flex gap-2">
            <button
              onClick={handleClearImage}
              className="rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 font-bold transition-all"
            >
              Ulangi/Pilih Gambar Baru
            </button>
            <button
              onClick={() => {
                // Let user insert data manually
                setErrorMsg(null);
                setFormData({
                  stock_code: "",
                  company_name: "",
                  last_price: null,
                  price_change: null,
                  price_change_percent: null,
                  open_price: null,
                  high_price: null,
                  low_price: null,
                  previous_close: null,
                  volume: null,
                  value: null,
                  frequency: null,
                  top_bid_price: null,
                  top_ask_price: null,
                  total_bid_lot: null,
                  total_ask_lot: null,
                  running_trade_status: "unknown",
                  chart_condition: "unknown",
                  nearest_support: null,
                  nearest_resistance: null,
                  visual_notes: [],
                  missing_fields: [],
                  ai_confidence: 0,
                });
              }}
              className="rounded-lg bg-[#22c55e]/15 text-[#22c55e] hover:bg-[#22c55e]/30 px-3 py-1.5 font-bold transition-all"
            >
              Isi Data Secara Manual
            </button>
          </div>
        </div>
      )}

      {/* STEPS MAIN PIPELINE CONTENT */}
      {!image && !formData && !isLoading && (
        <UploadBox onFileSelect={handleFileSelect} onError={setErrorMsg} />
      )}

      {isLoading && <LoadingAI />}

      {image && !isLoading && !formData && !errorMsg && (
        <div className="space-y-4">
          <ImagePreview imageBase64={image} onClear={handleClearImage} />
          <div className="rounded-xl border border-[#38bdf8]/10 bg-[#38bdf8]/5 p-4 flex items-center gap-3">
            <RefreshCw className="h-4 w-4 animate-spin text-[#38bdf8]" />
            <span className="text-xs text-[#38bdf8]">
              Sedang mentransfer screenshot ke server untuk membaca data bursa...
            </span>
          </div>
        </div>
      )}

      {formData && (
        <div className="space-y-6">
          {image && (
            <div className="opacity-95">
              <ImagePreview imageBase64={image} onClear={handleClearImage} />
            </div>
          )}
          <ExtractedDataForm
            data={formData}
            onChange={setFormData}
            onSubmit={handleFormSubmit}
            isSubmitting={isLoading}
          />
        </div>
      )}
    </div>
  );
}
