# EntryMap V2 - Personal Stock Analysis App for IDX (Indonesia Stock Exchange)

EntryMap V2 adalah asisten analisis trading pribadi khusus pasar bursa Indonesia (IDX). Aplikasi ini menscan tangkapan layar (screenshot) dari platform seperti RTI Business, Stockbit, Ajaib, IPOT, Mirae, dll., menggunakan kecerdasan buatan Gemini AI. Hasil scanning kemudian dikonversi menjadi draf yang dapat diubah secara langsung oleh pengguna sebelum mengkalkulasi skor pergerakan logis (0-100) serta merumuskan rencana manajemen risiko (trading plan: entry area, stop loss, take profit harian).

Aplikasi ini menggunakan model fullstack **React (Vite) + Express server** modern yang siap langsung dideploy secara serverless ke **Vercel** atau **Cloud Run**.

---

## 🚀 Fitur Utama
1. **Multimodal AI Visual Scan**: Menggunakan `gemini-3.5-flash` pada server untuk mempindai data ticker saham, OHLC prices, dan volume lot secara akurat.
2. **Review & Direct Edits**: Memungkinkan pengguna memeriksa dan melengkapi rincian data bursa sebelum dikalkulasi final.
3. **Advanced Scoring System (0-100)**: Rumus model bursa didasarkan pada 6 metrik utama (Momentum Chart, Orderbook Bid/Ask Ratio, Speed Running Trade, Volume Volume, Support Zonasi, dan Keunggulan Risk/Reward).
4. **Automated Trading Plans**: Menghitung secara otomatis level Stop Loss logis, Area Entry Agresif/Aman, Target TP1, serta TP2.
5. **Dual Scenario Generation**: Menyediakan rincian skenario pergerakan meluncur bursa (Bullish / Bearish) secara dinamis.
6. **Watchlist & History Manager**: Menyimpan riwayat serta portofolio daftar pantau aktif menggunakan **LocalStorage** peramban browser pengguna.

---

## 🛠️ Stack Teknologi
- **Frontend SPA**: React (v19) + React Router (v7) + Lucide Icons
- **Backend API Server**: Node.js Express (v4)
- **Kecerdasan Buatan**: `@google/genai` (SDK Gemini resmi terbaru)
- **Build & Bundler Tooling**: Vite + Tailwind CSS V4 + Esbuild (compile ke single target `dist/server.cjs` untuk cold-start super cepat)
- **Persistence**: Safe LocalStorage wrapper

---

## ⚙️ Langkah Instalasi Mandiri

### 1. Kloning & Install Dependensi
```bash
# Pastikan semua library terinstall sesuai package.json
npm install
```

### 2. Konfigurasi Environment Variables (`.env`)
Buat berkas `.env` atau `.env.local` pada direktori root, lalu isi API Key bursa Gemini Anda:
```env
GEMINI_API_KEY=isi_api_key_gemini_dari_google_ai_studio
```
*(Catatan: Kunci ini disimpan aman pada server dan tidak akan pernah dibocorkan atau diekspos ke browser)*

### 3. Jalankan Server Dev Lokal
```bash
npm run dev
```
Aplikasi akan langsung berjalan secara interaktif pada port 3000:
`http://localhost:3000`

### 4. Build untuk Produksi
```bash
npm run build
```
Script di atas akan melakukan build statis file client ke `/dist`, dan mem-bundle server backend menjadi berkas tunggal berkinerja tinggi `/dist/server.cjs`.

---

## ☁️ Cara Deploy ke Vercel

Untuk mendeploy proyek fullstack Node Express + Vite (React) ke Vercel secara mulus tanpa konfigurasi tambahan:

1. **Unggah Proyek ke GitHub**: Push folder hasil coding Anda ke dalam repositori GitHub pribadi.
2. **Sambungkan ke Vercel**: 
   - Masuk ke dashboard [Vercel](https://vercel.com).
   - Klik **Add New > Project**, lalu import repositori GitHub dari proyek EntryMap V2 Anda.
3. **Atur Environment Variables**:
   - Di bagian tab **Environment Variables**, tambahkan:
     - `GEMINI_API_KEY` = *(Isi dengan API Key bursa Gemini dari AI Studio)*
     - `NODE_ENV` = `production`
4. **Klik Deploy**: Vercel secara otomatis membaca script build dan start untuk meluncurkan serverless runtime Anda.

---

## ⚖️ Disclaimer Aktif
*Analisis bursa yang disajikan oleh EntryMap V2 sepenuhnya bersifat edukatif, bantu navigasi, dan simulasi matematis. Sistem ini tidak menawarkan pastinya cuan, anjuran all-in harian, garansi investasi bebas resiko, atau pom-pom saham. Pengguna bertanggung jawab penuh atas segala tindakan beli, simpan, maupun cut-loss di pasar modal sesungguhnya (DYOR).*
