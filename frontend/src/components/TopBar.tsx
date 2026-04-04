"use client";

import React from "react";
import { Search, Bell, Wallet } from "lucide-react";

export const TopBar: React.FC = () => {
  return (
    <div className="fixed top-0 right-0 left-0 lg:left-[240px] h-20 border-b border-white/5 bg-black/20 backdrop-blur-3xl flex items-center justify-between px-8 z-40">
      <div className="flex-1 max-w-md relative hidden md:block">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
        <input
          type="text"
          placeholder="Search markets, assets, users..."
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        />
      </div>

      <div className="flex items-center gap-6 ml-auto">
        <button className="relative p-2 text-white/40 hover:text-white transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
        </button>

        <button className="btn-primary flex items-center gap-2 !py-2.5 !px-6 text-sm">
          <Wallet className="w-4 h-4" />
          Connect Wallet
        </button>
      </div>
    </div>
  );
};
