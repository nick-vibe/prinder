"use client";

import { SwipeDeck } from "@/components/SwipeDeck";
import { Zap, Flame, Rocket } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 relative">
      {/* Decorative Background Elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-slow" />
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full animate-pulse-slow" />

      {/* Hero Section */}
      <header className="flex flex-col gap-4 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full flex items-center gap-2">
            <Flame className="w-4 h-4 text-primary" />
            <span className="text-primary text-xs font-black uppercase tracking-tighter">Hot Now</span>
          </div>
        </div>
        <h1 className="text-5xl font-black text-white font-syne tracking-tight">
          Today&apos;s <span className="text-gradient">Top Markets</span>
        </h1>
        <p className="text-white/40 text-lg max-w-xl font-medium">
          Swipe right to bet <span className="text-white">Yes</span>, swipe left for <span className="text-white">No</span>. 
          Powered by GenLayer AI resolution.
        </p>
      </header>

      {/* Swipe Section */}
      <section className="flex flex-col items-center gap-8 py-4">
        <SwipeDeck />
        
        <div className="flex items-center gap-12 text-white/20">
           <div className="flex flex-col items-center gap-2">
             <div className="w-16 h-16 rounded-full border-2 border-white/5 flex items-center justify-center hover:border-red-500/50 hover:text-red-500 transition-all cursor-pointer">
                <Zap className="w-8 h-8" />
             </div>
             <span className="text-[10px] font-bold uppercase tracking-widest text-center">Bearish</span>
           </div>

           <div className="flex flex-col items-center gap-2">
             <div className="w-20 h-20 rounded-full border-2 border-white/5 flex items-center justify-center hover:border-primary/50 hover:text-primary transition-all cursor-pointer shadow-xl">
                <Flame className="w-10 h-10" />
             </div>
             <span className="text-[10px] font-bold uppercase tracking-widest text-center">Super Like</span>
           </div>

           <div className="flex flex-col items-center gap-2">
             <div className="w-16 h-16 rounded-full border-2 border-white/5 flex items-center justify-center hover:border-green-500/50 hover:text-green-500 transition-all cursor-pointer">
                <Rocket className="w-8 h-8" />
             </div>
             <span className="text-[10px] font-bold uppercase tracking-widest text-center">Bullish</span>
           </div>
        </div>
      </section>

      {/* Stats / Activity Bar */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        {[
          { label: "Active Swipers", value: "1,204", color: "text-primary" },
          { label: "Total Volume", value: "$42.5M", color: "text-secondary" },
          { label: "Resolved Today", value: "42", color: "text-green-500" },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-6 flex flex-col gap-1">
             <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</span>
             <span className={`text-3xl font-black ${stat.color} font-syne`}>{stat.value}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
