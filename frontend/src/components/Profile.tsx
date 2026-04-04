"use client";

import React from "react";
import { User, Wallet, Flame, TrendingUp, History } from "lucide-react";

export const Profile: React.FC = () => {
  return (
    <div className="flex flex-col gap-12">
      <div className="flex items-center gap-8">
        <div className="w-32 h-32 bg-primary/20 rounded-[40px] flex items-center justify-center border-4 border-primary shadow-[0_0_40px_rgba(255,59,92,0.3)]">
           <User className="w-16 h-16 text-primary" />
        </div>
        <div className="flex flex-col gap-2">
           <h2 className="text-5xl font-black text-white font-syne uppercase tracking-tight">DegenKing</h2>
           <div className="flex items-center gap-4">
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/40 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                 <Wallet className="w-3 h-3" />
                 0x1234...abcd
              </span>
              <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                 <Flame className="w-3 h-3" />
                 7 Day Streak
              </span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
         {[
           { label: "Total Predictions", value: "242", icon: TrendingUp, color: "text-white" },
           { label: "Win Rate", value: "82%", icon: Flame, color: "text-primary" },
           { label: "Net PnL", value: "+14,200", icon: Wallet, color: "text-green-500" },
           { label: "Pending", value: "12", icon: History, color: "text-secondary" },
         ].map((stat) => (
           <div key={stat.label} className="glass-card p-8 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-white/20 mb-2">
                 <stat.icon className="w-4 h-4" />
                 <span className="text-[10px] font-black uppercase tracking-widest">{stat.label}</span>
              </div>
              <span className={`text-4xl font-black ${stat.color} font-syne`}>{stat.value}</span>
           </div>
         ))}
      </div>

      <section className="flex flex-col gap-6">
         <div className="flex items-center gap-4">
            <History className="w-8 h-8 text-white/20" />
            <h3 className="text-2xl font-bold text-white font-syne uppercase tracking-widest">Recent Activity</h3>
         </div>
         <div className="glass-card p-12 flex flex-col items-center justify-center text-center gap-4 bg-white/[0.01]">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
               <History className="w-8 h-8 text-white/20" />
            </div>
            <p className="text-white/40 font-medium">No recent activity found. Start swiping to make history!</p>
            <button className="btn-secondary mt-2">Start Swiping</button>
         </div>
      </section>
    </div>
  );
};
