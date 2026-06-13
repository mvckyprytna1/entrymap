/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Maximum body size limit (5MB for base64 screenshots)
app.use(express.json({ limit: "10mb" }));

// Initialize Gemini SDK lazily
let geminiClientCache: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (geminiClientCache) return geminiClientCache;

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error(
      "GEMINI_API_KEY belum diset. Silakan konfigurasi API Key Anda melalui menu Secrets di AI Studio."
    );
  }

  geminiClientCache = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
  return geminiClientCache;
}

// ---------------------------------------------------------------------------
// API ENDPOINTS
// ---------------------------------------------------------------------------

app.post("/api/analyze-image", async (req, res) => {
  try {
    const { imageBase64, mimeType } = req.body;

    if (!imageBase64) {
      return res.status(400).json({
        error: "User belum upload gambar. Silakan lampirkan gambar screenshot aplikasi trading.",
      });
    }

    // Validate MIME type
    const validMimes = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    if (!mimeType || !validMimes.includes(mimeType)) {
      return res.status(400).json({
        error: "Format file tidak didukung. Harap upload gambar format PNG, JPG,, atau WEBP.",
      });
    }

    // Initialize Gemini SDK
    let ai: GoogleGenAI;
    try {
      ai = getGeminiClient();
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }

    // Convert base64 data to Gemini standard inline part
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
    const imagePart = {
      inlineData: {
        mimeType,
        data: cleanBase64,
      },
    };

    const textPart = {
      text: "Kamu adalah sistem ekstraksi data saham IDX dari screenshot aplikasi trading (seperti RTI, Stockbit, IPOT, Ajaib, dll). " +
        "Tugasmu hanya membaca data visual yang terlihat kuat pada gambar. " +
        "Jangan memberi rekomendasi beli atau jual. Jangan mengarang angka. Jika data tidak terlihat atau tidak yakin, isi null. " +
        "Ekstrak kode saham (uppercase), nama perusahaan, harga saat ini, OHLC sperti open, high, low, previous close, volume (dalam Lot), value (dalam Rupiah), transaction frequency, bid/ask price teratas, total bid/ask lot, running trade status dominan, kondisi visual grafis chart jika terlihat (seperti uptrend/breakout/sideways), visual support & resistance terdekat, missing_fields, visual_notes, dan confidence level pembacaan Anda.",
    };

    // Use Gemini 3.5 Flash for multimodal visual classification
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, textPart] },
      config: {
        systemInstruction: "Kamu adalah asisten analis saham profesional khusus pasar modal Indonesia (IDX) yang presisi. Kembalikan data dalam format JSON sesuai skema persis yang diminta.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["running_trade_status", "chart_condition", "visual_notes", "missing_fields", "ai_confidence"],
          properties: {
            stock_code: {
              type: Type.STRING,
              description: "Kode ticker saham 4 huruf kapital (misal: BBRI, TLKM, GOTO, dll). Isi null jika tidak terbaca.",
            },
            company_name: {
              type: Type.STRING,
              description: "Nama emiten saham. Isi null jika tidak terbaca.",
            },
            last_price: {
              type: Type.NUMBER,
              description: "Harga perdagangan terakhir (last price) berupa nilai numerik.",
            },
            price_change: {
              type: Type.NUMBER,
              description: "Perubahan harga nominal (+/-).",
            },
            price_change_percent: {
              type: Type.NUMBER,
              description: "Persentase perubahan harga.",
            },
            open_price: {
              type: Type.NUMBER,
              description: "Harga pembukaan (Open price).",
            },
            high_price: {
              type: Type.NUMBER,
              description: "Harga tertinggi harian (High price).",
            },
            low_price: {
              type: Type.NUMBER,
              description: "Harga terendah harian (Low price).",
            },
            previous_close: {
              type: Type.NUMBER,
              description: "Harga penutupan hari bursa sebelumnya (Prev Close).",
            },
            volume: {
              type: Type.NUMBER,
              description: "Total volume transaksi dalam satuan LOT (bukan lembar saham), numerik saja.",
            },
            value: {
              type: Type.NUMBER,
              description: "Total nilai transaksi (Value) dalam Rupiah.",
            },
            frequency: {
              type: Type.NUMBER,
              description: "Total frekuensi transaksi.",
            },
            top_bid_price: {
              type: Type.NUMBER,
              description: "Harga BID urutan teratas pada orderbook.",
            },
            top_ask_price: {
              type: Type.NUMBER,
              description: "Harga ASK/OFFER urutan teratas pada orderbook.",
            },
            total_bid_lot: {
              type: Type.NUMBER,
              description: "Total akumulasi BID lot keseluruhan.",
            },
            total_ask_lot: {
              type: Type.NUMBER,
              description: "Total akumulasi ASK lot keseluruhan.",
            },
            running_trade_status: {
              type: Type.STRING,
              description: "Status running trade yang dominan apakah bullish, bearish, neutral, atau unknown.",
            },
            chart_condition: {
              type: Type.STRING,
              description: "Kondisi teknikal/struktur chart yang tersirat: uptrend, downtrend, sideways, breakout, breakdown, pullback, rejection, atau unknown.",
            },
            nearest_support: {
              type: Type.NUMBER,
              description: "Level support terdekat secara visual atau harga terendah signifikan harian.",
            },
            nearest_resistance: {
              type: Type.NUMBER,
              description: "Level resistance terdekat secara visual atau harga tertinggi signifikan harian.",
            },
            visual_notes: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Catatan visual penting seperti candlestick pattern, volume spike, atau anomali buy/sell.",
            },
            missing_fields: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Daftar field penting yang gagal diidentifikasi atau tidak nampak di gambar.",
            },
            ai_confidence: {
              type: Type.INTEGER,
              description: "Tingkat kepercayaan pembacaan AI model (nilai rentang 0 - 100).",
            },
          },
        },
      },
    });

    const textResult = response.text;
    if (!textResult) {
      throw new Error("Gagal menerima respons ekstraksi visual dari AI.");
    }

    // Clean potential markdown wrap
    const cleanedText = textResult
      .trim()
      .replace(/^```json/i, "")
      .replace(/```$/, "")
      .trim();

    const parsedJson = JSON.parse(cleanedText);
    return res.json(parsedJson);

  } catch (err: any) {
    console.error("API Error during image analysis:", err);
    return res.status(500).json({
      error: `AI belum berhasil membaca screenshot ini. Coba gunakan gambar yang lebih terang & jelas atau isi data secara manual. Detail: ${err.message}`,
    });
  }
});

// ---------------------------------------------------------------------------
// FRONTEND ROUTING & STATIC SERVING
// ---------------------------------------------------------------------------

async function setupApp() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode with Vite Dev Server Middleware
    console.log("Starting server in DEVELOPMENT mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode: Serve compiled static files
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EntryMap V2 Server running on http://localhost:${PORT}`);
  });
}

setupApp().catch((err) => {
  console.error("Critical error setting up application server:", err);
});
