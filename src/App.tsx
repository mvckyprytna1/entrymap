/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

// Page imports
import LandingPage from "./pages/LandingPage";
import DashboardPage from "./pages/DashboardPage";
import AnalyzePage from "./pages/AnalyzePage";
import ResultPage from "./pages/ResultPage";
import HistoryPage from "./pages/HistoryPage";
import WatchlistPage from "./pages/WatchlistPage";

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <BrowserRouter>
      <div id="entrymap-app-shell" className="min-h-screen bg-[#0f172a] font-sans text-gray-100 flex flex-col selection:bg-[#22c55e]/30 selection:text-white">
        {/* TOP COMPLIANT NAVBAR */}
        <Navbar onToggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />

        {/* INNER WRAPPER ROW */}
        <div className="flex flex-1 relative">
          {/* RESPONSIVE DRAWER SIDEBAR */}
          <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

          {/* MAIN PANELS BOX */}
          <main className="flex-1 min-w-0 flex flex-col">
            <div className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/analyze" element={<AnalyzePage />} />
                <Route path="/result" element={<ResultPage />} />
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/watchlist" element={<WatchlistPage />} />
                {/* Fallback route */}
                <Route path="*" element={<LandingPage />} />
              </Routes>
            </div>

            {/* HIGHLY INTEGRATED FOOTHOLD FOOTER */}
            <footer className="mt-auto border-t border-white/5 bg-[#0b0f19] py-6 px-4">
              <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94a3b8]">
                <span>
                  &copy; {new Date().getFullYear()} **EntryMap V2** &bull; IDX Stock Scanning Dashboard. All Rights Reserved.
                </span>
                <span className="flex items-center gap-2">
                  Powered by <span className="font-bold text-[#22c55e]">Gemini 3.5 Flash API</span> &bull; Offline Storage Enabled
                </span>
              </div>
            </footer>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
