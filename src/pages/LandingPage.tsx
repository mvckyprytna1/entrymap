/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Link } from "react-router-dom";
import { TrendingUp, Cpu, Layers, ShieldCheck, History, ArrowRight } from "lucide-react";
import DisclaimerBox from "../components/DisclaimerBox";

export default function LandingPage() {
  return (
    <div className="relative isolate overflow-hidden bg-transparent text-white">
      {/* HERO SECTION */}
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded border border-white/5 bg-white/5 text-[#22c55e]">
            <Cpu className="h-5 w-5" />
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl font-display">
            Satu Screenshot. <br />
            <span className="text-[#22c55e] font-display">
              Analisis Trading Plan Instan.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-slate-400">
            <strong>EntryMap V2</strong> memanfaatkan kecerdasan buatan Gemini AI untuk memindai tangkapan layar (screenshot) portofolio atau RTI saham harian Anda. Sistem mengekstrak data penting secara otomatis, menghitung skor kualitas momentum, dan memformulasikan trading plan yang matang.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/analyze"
              className="group flex items-center gap-2 rounded bg-[#22c55e] hover:bg-[#16a34a] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#0f172a] shadow-lg shadow-green-500/10 transition-all duration-200"
            >
              Mulai Analisis Sekarang
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/dashboard"
              className="rounded border border-white/5 bg-white/5 hover:bg-white/10 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-all duration-200"
            >
              Lihat Dashboard
            </Link>
          </div>
        </div>
      </div>

      {/* COMPATIBILITY LOGOS HEADER */}
      <div className="border-y border-white/5 bg-white/[0.01] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Mendukung Screenshot Dari Berbagai Platform Trading Terkemuka
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-6 sm:gap-12 opacity-60">
            <span className="text-xs font-bold font-mono tracking-widest text-slate-400">STOCKBIT</span>
            <span className="text-xs font-bold font-mono tracking-widest text-slate-400">RTI BUSINESS</span>
            <span className="text-xs font-bold font-mono tracking-widest text-slate-400">AJAIB SAHAM</span>
            <span className="text-xs font-bold font-mono tracking-widest text-slate-400">IPOT TRADING</span>
            <span className="text-xs font-bold font-mono tracking-widest text-slate-400">MNCS / MIRAE</span>
          </div>
        </div>
      </div>

      {/* CORE FEATURES GRID */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-black text-white sm:text-3xl font-display uppercase tracking-wider">Bagaimana EntryMap Membantu Anda?</h2>
          <p className="mx-auto mt-2 max-w-lg text-xs text-slate-500">
            Empat pilar pemetaan bursa instan yang aman, rapi, dan modular dalam hitungan detik.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* FEATURE 1 */}
          <div className="tech-card p-6 shadow-xl">
            <div className="mb-4 flex h-9 w-9 items-center justify-center rounded border border-[#22c55e]/15 bg-[#22c55e]/5 text-green-400">
              <Cpu className="h-4 w-4" />
            </div>
            <h3 className="mb-2 text-xs font-bold text-white uppercase tracking-wider font-mono">Visual Scanning AI</h3>
            <p className="text-xs leading-relaxed text-slate-400">
              Model optik multimodal membaca kode emiten, harga harian, lot bid/ask, dan visual chart secara otomatis.
            </p>
          </div>

          {/* FEATURE 2 */}
          <div className="tech-card tech-card-sky p-6 shadow-xl">
            <div className="mb-4 flex h-9 w-9 items-center justify-center rounded border border-sky-500/15 bg-sky-500/5 text-sky-400">
              <Layers className="h-4 w-4" />
            </div>
            <h3 className="mb-2 text-xs font-bold text-white uppercase tracking-wider font-mono">Advanced Scoring</h3>
            <p className="text-xs leading-relaxed text-slate-400">
              Perhitungan indeks (0-100) mengutamakan momentum harga, tekanan antrean saham, serta volume frekuensi transaksi.
            </p>
          </div>

          {/* FEATURE 3 */}
          <div className="tech-card p-6 shadow-xl">
            <div className="mb-4 flex h-9 w-9 items-center justify-center rounded border border-emerald-500/15 bg-emerald-500/5 text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <h3 className="mb-2 text-xs font-bold text-white uppercase tracking-wider font-mono">Risk Management</h3>
            <p className="text-xs leading-relaxed text-slate-400">
              Kalkulator presisi langsung menargetkan batasan Stop Loss logis harian, area beli agresif/aman, serta TP bursa.
            </p>
          </div>

          {/* FEATURE 4 */}
          <div className="tech-card tech-card-sky p-6 shadow-xl">
            <div className="mb-4 flex h-9 w-9 items-center justify-center rounded border border-purple-500/15 bg-purple-500/5 text-purple-400">
              <History className="h-4 w-4" />
            </div>
            <h3 className="mb-2 text-xs font-bold text-white uppercase tracking-wider font-mono">History & Watchlist</h3>
            <p className="text-xs leading-relaxed text-slate-400">
              Arsip analisis tersimpan aman tanpa database server (LocalStorage), lengkap dengan tab pantauan saham aktif.
            </p>
          </div>
        </div>

        {/* BOTTOM DISCLAIMER BOX */}
        <div className="mt-12">
          <DisclaimerBox />
        </div>
      </div>
    </div>
  );
}
