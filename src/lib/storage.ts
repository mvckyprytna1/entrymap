/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HistoryItem, WatchlistItem } from "./types";

const HISTORY_KEY = "entrymap_v2_analyses_history";
const WATCHLIST_KEY = "entrymap_v2_watchlist";

export function getAnalyses(): HistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error loading analysis history from localStorage:", e);
    return [];
  }
}

export function saveAnalysis(item: Omit<HistoryItem, "id" | "createdAt">): HistoryItem {
  const list = getAnalyses();
  const newItem: HistoryItem = {
    ...item,
    id: `scan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  };
  list.unshift(newItem); // Premium: add latest first

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
    } catch (e) {
      console.error("Error saving analysis to localStorage:", e);
    }
  }
  return newItem;
}

export function deleteAnalysis(id: string): void {
  const list = getAnalyses();
  const updated = list.filter((item) => item.id !== id);
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Error deleting analysis from localStorage:", e);
    }
  }
}

export function getWatchlists(): WatchlistItem[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(WATCHLIST_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error loading watchlist from localStorage:", e);
    return [];
  }
}

export function saveWatchlist(item: Omit<WatchlistItem, "id" | "createdAt">): WatchlistItem {
  const list = getWatchlists();
  const newItem: WatchlistItem = {
    ...item,
    id: `wl_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  };
  list.unshift(newItem);

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
    } catch (e) {
      console.error("Error saving watchlist item to localStorage:", e);
    }
  }
  return newItem;
}

export function deleteWatchlist(id: string): void {
  const list = getWatchlists();
  const updated = list.filter((item) => item.id !== id);
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Error deleting watchlist from localStorage:", e);
    }
  }
}
