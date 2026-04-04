"use client";

import React from "react";
import { Home, Grid, Trophy, User, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { icon: Home, label: "Feed", active: true },
  { icon: Grid, label: "Markets", active: false },
  { icon: Trophy, label: "Leaderboard", active: false },
  { icon: User, label: "Profile", active: false },
];

export const Sidebar: React.FC = () => {
  return (
    <div className="fixed left-0 top-0 bottom-0 w-[240px] bg-black/40 border-r border-white/5 backdrop-blur-3xl hidden lg:flex flex-col p-6 z-50">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(255,59,92,0.5)]">
           <span className="text-white font-black text-2xl">P</span>
        </div>
        <span className="text-2xl font-black text-white tracking-widest font-syne">PRINDER</span>
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            className={cn(
              "flex items-center gap-4 px-4 py-4 rounded-2xl transition-all font-bold group",
              item.active 
                ? "bg-primary/10 text-primary shadow-[0_0_15px_rgba(255,59,92,0.1)]" 
                : "text-white/40 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon className={cn("w-6 h-6", item.active ? "text-primary" : "text-white/20 group-hover:text-white")} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="flex flex-col gap-4 mt-auto">
        <button className="flex items-center gap-4 px-4 py-4 rounded-2xl text-white/40 hover:bg-white/5 hover:text-white transition-all font-bold">
           <Settings className="w-6 h-6" />
           Settings
        </button>
        <button className="flex items-center gap-4 px-4 py-4 rounded-2xl text-red-500 hover:bg-red-500/10 transition-all font-bold">
           <LogOut className="w-6 h-6" />
           Logout
        </button>
      </div>
    </div>
  );
};
