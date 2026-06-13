/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Cpu, RefreshCw, BarChart2, ShieldAlert } from "lucide-react";

export default function LoadingAI() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    "Menghubungkan ke modul Gemini AI...",
    "Mengunggah gambar screenshot trading...",
    "Pemindaian piksel gambar & angka data visual...",
    "Mengidentifikasi kode TICKER saham IDX & Emiten...",
    "Membaca rentang orderbook (BID vs ASK lot)...",
    "Mengkategorikan status Running Trade & Chart...",
    "Menyusun review draf data harga bursa...",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-white/5 bg-[#111827] p-8 text-center shadow-xl">
      {/* GLOW SPINNER */}
      <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 rounded-full border-4 border-[#22c55e]/10"></div>
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-t-[#22c55e] border-r-transparent border-b-transparent border-l-transparent"></div>
        <Cpu className="h-8 w-8 text-[#22c55e] animate-pulse" />
      </div>

      <h3 className="mb-2 text-lg font-bold text-white">Memproses Screenshot</h3>
      <p className="mb-4 text-xs text-[#94a3b8] max-w-xs leading-relaxed">
        Harap tunggu, model kecerdasan buatan sedang mengekstrak data numerik bursa dari gambar Anda.
      </p>

      {/* STEP LOOPER */}
      <div className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 shadow-inner">
        <RefreshCw className="h-3.5 w-3.5 animate-spin text-[#22c55e]" />
        <span className="text-[11px] font-semibold text-white tracking-wide">
          {steps[activeStep]}
        </span>
      </div>

      <div className="mt-6 flex gap-1">
        {steps.map((_, idx) => (
          <div
            key={idx}
            className={`h-1.5 w-6 rounded-full transition-all duration-300 ${
              idx === activeStep ? "bg-[#22c55e] w-8" : "bg-white/10"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
