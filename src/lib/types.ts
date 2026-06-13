/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StockExtractedData {
  stock_code: string | null;
  company_name: string | null;
  last_price: number | null;
  price_change: number | null;
  price_change_percent: number | null;
  open_price: number | null;
  high_price: number | null;
  low_price: number | null;
  previous_close: number | null;
  volume: number | null;
  value: number | null;
  frequency: number | null;
  top_bid_price: number | null;
  top_ask_price: number | null;
  total_bid_lot: number | null;
  total_ask_lot: number | null;
  running_trade_status: "bullish" | "bearish" | "neutral" | "unknown";
  chart_condition: "uptrend" | "downtrend" | "sideways" | "breakout" | "breakdown" | "pullback" | "rejection" | "unknown";
  nearest_support: number | null;
  nearest_resistance: number | null;
  visual_notes: string[];
  missing_fields: string[];
  ai_confidence: number;
}

export interface AnalysisScore {
  momentum: number;
  orderbook: number;
  running_trade: number;
  volume_activity: number;
  support_resistance: number;
  risk_reward: number;
  total: number;
}

export interface AnalysisResult {
  score: AnalysisScore;
  status: "Strong Watch" | "Watchlist" | "Neutral" | "High Risk" | "Avoid";
  entry_aggressive: string;
  entry_safe: string;
  stop_loss: number;
  take_profit_1: number;
  take_profit_2: number;
  scenario_bullish: string;
  scenario_bearish: string;
  warnings: string[];
  conclusion: string;
}

export interface HistoryItem {
  id: string;
  createdAt: string;
  extractedData: StockExtractedData;
  analysisResult: AnalysisResult;
  imagePreview?: string | null;
}

export interface WatchlistItem {
  id: string;
  stock_code: string;
  last_price: number;
  entry_plan: string;
  stop_loss: number;
  take_profit: string;
  notes: string;
  createdAt: string;
}
