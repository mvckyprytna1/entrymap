/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StockExtractedData, AnalysisResult, AnalysisScore } from "./types";

export function calculateAnalysis(data: StockExtractedData): AnalysisResult {
  const warnings: string[] = [];
  const lastPrice = data.last_price || 0;

  // 1. Momentum Harga Score (Max 20)
  let momentumScore = 5;
  switch (data.chart_condition) {
    case "breakout":
      momentumScore = 20;
      break;
    case "uptrend":
      momentumScore = 15;
      break;
    case "pullback":
      momentumScore = 13;
      break;
    case "sideways":
      momentumScore = 8;
      break;
    case "rejection":
      momentumScore = 6;
      break;
    case "downtrend":
      momentumScore = 4;
      break;
    case "breakdown":
      momentumScore = 2;
      break;
    case "unknown":
    default:
      momentumScore = 5;
      break;
  }

  // 2. Orderbook Pressure Score (Max 20)
  let orderbookScore = 7;
  let bidAskRatio = 1.0;

  if (
    data.total_bid_lot !== null &&
    data.total_ask_lot !== null &&
    data.total_bid_lot > 0 &&
    data.total_ask_lot > 0
  ) {
    bidAskRatio = data.total_bid_lot / data.total_ask_lot;
    if (bidAskRatio >= 2.0) {
      orderbookScore = 20;
    } else if (bidAskRatio >= 1.5) {
      orderbookScore = 16;
    } else if (bidAskRatio >= 1.1) {
      orderbookScore = 12;
    } else if (bidAskRatio >= 0.8) {
      orderbookScore = 8;
    } else {
      orderbookScore = 4;
    }
  } else {
    warnings.push("Data orderbook tidak lengkap atau tidak terbaca dari screenshot. Analisis orderbook terbatas.");
  }

  // 3. Running Trade Score (Max 20)
  let runningTradeScore = 7;
  switch (data.running_trade_status) {
    case "bullish":
      runningTradeScore = 18;
      break;
    case "neutral":
      runningTradeScore = 10;
      break;
    case "bearish":
      runningTradeScore = 4;
      break;
    case "unknown":
    default:
      runningTradeScore = 7;
      break;
  }

  // 4. Volume / Activity Score (Max 15)
  // Let's estimate based on typical IDX frequency or transaction value if present
  // Also can check if data has explicit volume or explicit indicator
  let volumeScore = 10;
  if (data.frequency && data.frequency > 15000) {
    volumeScore = 15; // High activity
  } else if (data.frequency && data.frequency > 5000) {
    volumeScore = 10; // Medium activity
  } else if (data.frequency && data.frequency > 0) {
    volumeScore = 5;  // Low activity
  } else if (data.volume && data.volume > 100000) {
    volumeScore = 12;
  } else {
    // Check custom visual notes or missing fields
    if (data.visual_notes.some(note => note.toLowerCase().includes("volume besar") || note.toLowerCase().includes("akumulasi"))) {
      volumeScore = 15;
    } else {
      volumeScore = data.volume !== null ? 10 : 6;
    }
  }

  // 5. Support & Resistance Score (Max 15)
  let supportResistanceScore = 7;
  if (lastPrice > 0 && data.nearest_support !== null && data.nearest_resistance !== null) {
    const s = data.nearest_support;
    const r = data.nearest_resistance;

    if (lastPrice < s) {
      supportResistanceScore = 3; // Breakdown support
    } else if (lastPrice >= r) {
      supportResistanceScore = 6; // Too close or above resistance (needs breakout confirmation)
    } else {
      const range = r - s;
      if (range > 0) {
        const spotRatio = (lastPrice - s) / range;
        if (spotRatio <= 0.35) {
          // Close to support, wide gap to resistance
          supportResistanceScore = 15;
        } else if (spotRatio <= 0.70) {
          // Mid-range
          supportResistanceScore = 10;
        } else {
          // Close to resistance
          supportResistanceScore = 6;
        }
      } else {
        supportResistanceScore = 10;
      }
    }
  } else {
    supportResistanceScore = 7;
  }

  // Calculate Entry, SL & TP Levels before R/R score
  const fallbackSLPct = 0.04; // 4% fallback SL
  const fallbackTP1Pct = 0.05; // 5% fallback TP1
  const fallbackTP2Pct = 0.10; // 10% fallback TP2

  let entryAggressiveStr = "";
  let entrySafeStr = "";
  let stopLossVal = 0;
  let tp1Val = 0;
  let tp2Val = 0;

  // Determine levels
  if (lastPrice > 0) {
    // Stop Loss
    if (data.nearest_support && data.nearest_support < lastPrice) {
      // 1-2 ticks below support
      stopLossVal = Math.floor(data.nearest_support * 0.98);
    } else {
      stopLossVal = Math.floor(lastPrice * (1 - fallbackSLPct));
    }

    // Take Profit 1
    if (data.nearest_resistance && data.nearest_resistance > lastPrice) {
      tp1Val = data.nearest_resistance;
    } else {
      tp1Val = Math.floor(lastPrice * (1 + fallbackTP1Pct));
    }

    // Take Profit 2
    if (data.nearest_resistance && data.nearest_resistance > lastPrice) {
      const gap = data.nearest_resistance - lastPrice;
      tp2Val = Math.floor(data.nearest_resistance + gap * 0.8);
    } else {
      tp2Val = Math.floor(lastPrice * (1 + fallbackTP2Pct));
    }

    // Entry Plans
    if (data.chart_condition === "breakout") {
      entryAggressiveStr = `Hajar Kanan (HAKA) dekat harga saat ini: Rp ${lastPrice}`;
      entrySafeStr = `Beli saat pullback di atas resistance yang pecah: Rp ${Math.floor(lastPrice * 0.99)} - Rp ${lastPrice}`;
    } else if (data.chart_condition === "pullback") {
      entryAggressiveStr = `Beli di area support saat ini: Rp ${data.nearest_support || Math.floor(lastPrice * 0.97)}`;
      entrySafeStr = `Tunggu pantulan terkonfirmasi di hijau/rebound: Rp ${Math.floor(lastPrice * 0.99)} - Rp ${lastPrice}`;
    } else {
      entryAggressiveStr = `Beli bertahap dekat Rp ${lastPrice}`;
      if (data.nearest_support) {
        entrySafeStr = `Pasang antrean di dekat support area: Rp ${data.nearest_support} - Rp ${Math.floor(data.nearest_support * 1.01)}`;
      } else {
        entrySafeStr = `Tunggu konfirmasi trend reversal dekat area: Rp ${Math.floor(lastPrice * 0.97)}`;
      }
    }
  } else {
    entryAggressiveStr = "Data harga terakhir tidak tersedia.";
    entrySafeStr = "Silakan tentukan secara manual.";
  }

  // 6. Risk / Reward Score (Max 10)
  let riskRewardScore = 4;
  let calculatedRR = 1.0;
  if (lastPrice > 0 && stopLossVal > 0 && tp1Val > 0) {
    const risk = lastPrice - stopLossVal;
    const reward = tp1Val - lastPrice;
    if (risk > 0 && reward > 0) {
      calculatedRR = reward / risk;
      if (calculatedRR >= 3) {
        riskRewardScore = 10;
      } else if (calculatedRR >= 2) {
        riskRewardScore = 8;
      } else if (calculatedRR >= 1.5) {
        riskRewardScore = 6;
      } else if (calculatedRR >= 1) {
        riskRewardScore = 4;
      } else {
        riskRewardScore = 2;
      }
    }
  }

  // Total Score Sum
  const totalScore = momentumScore + orderbookScore + runningTradeScore + volumeScore + supportResistanceScore + riskRewardScore;

  // Status mapping
  let status: "Strong Watch" | "Watchlist" | "Neutral" | "High Risk" | "Avoid" = "Neutral";
  if (totalScore >= 85) {
    status = "Strong Watch";
  } else if (totalScore >= 70) {
    status = "Watchlist";
  } else if (totalScore >= 55) {
    status = "Neutral";
  } else if (totalScore >= 40) {
    status = "High Risk";
  } else {
    status = "Avoid";
  }

  // Construct dynamic warning signals
  if (data.ai_confidence < 60) {
    warnings.push("Confidence AI rendah. Harap memeriksa kesesuaian angka visual dari screenshot secara manual.");
  }
  if (lastPrice > 0 && data.nearest_resistance !== null) {
    const spaceToRes = (data.nearest_resistance - lastPrice) / lastPrice;
    if (spaceToRes > 0 && spaceToRes <= 0.02) {
      warnings.push("Harga terlalu dekat dengan area resistance terdekat. Jangan FOMO, tunggu konfirmasi breakout.");
    }
  }
  if (calculatedRR < 1.0 && lastPrice > 0) {
    warnings.push("Risk reward ratio kurang ideal (< 1.0). Rasio kerugian potensial lebih besar daripada target profit pertama.");
  }

  // Conclusion generation
  let conclusion = "";
  const stockName = data.stock_code || "Saham";
  if (status === "Strong Watch") {
    conclusion = `${stockName} menunjukkan momentum beli yang sangat solid dipadukan dengan orderbook pressure yang mendukung peningkatan harga. Level entry aman sangat ideal setelah breakout terkonfirmasi.`;
  } else if (status === "Watchlist") {
    conclusion = `${stockName} berpotensi naik dan layak dipantau dalam daftar pantau. Direkomendasikan melakukan entry bertahap di dekat support area atau menunggu momentum volume besar berikutnya untuk konfirmasi.`;
  } else if (status === "Neutral") {
    conclusion = `${stockName} saat ini dalam kondisi netral atau sedang konsolidasi sideways tanpa arah pergerakan yang jelas. Lebih baik menunggu konfirmasi volume aktivitas atau tren lanjutannya sebelum melakukan transaksi.`;
  } else if (status === "High Risk") {
    conclusion = `${stockName} memiliki risiko transaksi yang cukup tinggi saat ini. Pergerakan harga didominasi tren bearish atau tekanan jual (ask pressure) pada orderbook yang tinggi. Jaga ketat stop loss jika berniat spekulasi.`;
  } else {
    conclusion = `${stockName} menunjukkan indikasi pelemahan yang signifikan (rejection/breakdown) dengan risiko sangat tinggi. Sangat direkomendasikan untuk menghindari entry pada saat ini sampai terbentuk base support baru yang valid.`;
  }

  // Skenario text
  const candleType = data.price_change !== null && data.price_change >= 0 ? "hijau" : "merah";
  const scenarioBullish = `Bila harga bertahan di atas area support Rp ${data.nearest_support || Math.floor(lastPrice * 0.96)} dan berhasil menembus resistancestrong Rp ${data.nearest_resistance || tp1Val} disertai volume akumulasi, target kenaikan berikutnya berlanjut menuju Rp ${tp2Val}.`;
  const scenarioBearish = `Batal entry atau segera cut loss bila harga melemah menembus ke bawah batasan Rp ${stopLossVal}. Tekanan jual yang besar berisiko menekan harga turun lebih lanjut mencari tumpuan support psikologis berikutnya.`;

  return {
    score: {
      momentum: momentumScore,
      orderbook: orderbookScore,
      running_trade: runningTradeScore,
      volume_activity: volumeScore,
      support_resistance: supportResistanceScore,
      risk_reward: riskRewardScore,
      total: totalScore
    },
    status,
    entry_aggressive: entryAggressiveStr,
    entry_safe: entrySafeStr,
    stop_loss: stopLossVal,
    take_profit_1: tp1Val,
    take_profit_2: tp2Val,
    scenario_bullish: scenarioBullish,
    scenario_bearish: scenarioBearish,
    warnings,
    conclusion
  };
}
