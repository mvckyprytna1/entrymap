/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { TrendingUp, LayoutDashboard, Search, History, BookOpen, Menu, X } from "lucide-react";
import { cn } from "../lib/utils";

interface NavbarProps {
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

export default function Navbar({ onToggleSidebar, isSidebarOpen }: NavbarProps) {
  const location = useLocation();

  const menuItems = [
    { label: "Beranda", path: "/", icon: BookOpen },
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Analisis Saham", path: "/analyze", icon: Search },
    { label: "Riwayat", path: "/history", icon: History },
    { label: "Watchlist", path: "/watchlist", icon: TrendingUp },
  ];

  return (
    <header id="app-navbar" className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#111827]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* LOGO */}
        <div className="flex items-center gap-3">
          {onToggleSidebar && (
            <button
              onClick={onToggleSidebar}
              className="mr-1 block rounded p-1 text-[#94a3b8] hover:bg-white/5 hover:text-white md:hidden"
              aria-label="Toggle Menu"
            >
              {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          )}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-[#22c55e] text-[#0f172a] font-bold shadow-md shadow-green-500/20">
              E
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">
                EntryMap
              </span>
              <span className="ml-1 text-[#22c55e] font-bold">
                V2
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border border-transparent",
                  isActive
                    ? "bg-white/5 text-[#22c55e] border-white/5"
                    : "text-[#94a3b8] hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side status badge */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded border border-white/5 bg-white/5 px-3 py-1 text-[10px] uppercase font-bold tracking-widest text-[#94a3b8] sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e] animate-pulse"></span>
            IDX Live Terminal
          </div>
        </div>
      </div>
    </header>
  );
}
