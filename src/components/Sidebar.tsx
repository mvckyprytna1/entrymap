/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { TrendingUp, LayoutDashboard, Search, History, BookOpen, AlertTriangle } from "lucide-react";
import { cn } from "../lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();

  const menuItems = [
    { label: "Beranda", path: "/", icon: BookOpen },
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Analisis Saham", path: "/analyze", icon: Search },
    { label: "Riwayat", path: "/history", icon: History },
    { label: "Watchlist", path: "/watchlist", icon: TrendingUp },
  ];

  return (
    <>
      {/* Mobile Sidebar overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      <aside
        id="app-sidebar"
        className={cn(
          "fixed bottom-0 top-16 z-40 w-64 border-r border-white/5 bg-[#111827] p-5 transition-all duration-300 md:sticky md:top-16 md:block md:h-[calc(100vh-64px)]",
          isOpen ? "left-0" : "-left-64 md:left-0"
        )}
      >
        <div className="flex h-full flex-col justify-between">
          <div className="space-y-6">
            <div className="text-[10px] font-bold tracking-widest text-[#64748b] uppercase px-3">
              MENU UTAMA
            </div>
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 border border-transparent",
                      isActive
                        ? "bg-white/5 text-[#22c55e] border-white/5 font-semibold"
                        : "text-[#94a3b8] hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <Icon className="h-4.5 w-4.5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer Disclaimer Mini Warning */}
          <div className="rounded-xl border border-white/5 bg-slate-800/20 p-4 text-[11px] leading-relaxed text-slate-400">
            <div className="mb-1 flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-wider text-[#94a3b8]">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
              Disclaimer
            </div>
            Analisis ini hanya alat bantu pribadi, bukan ajakan beli/jual. Risiko sepenuhnya milik pengguna.
          </div>
        </div>
      </aside>
    </>
  );
}
