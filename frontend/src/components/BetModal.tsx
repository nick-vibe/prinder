"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, Wallet, Flame } from "lucide-react";

interface BetModalProps {
  isOpen: boolean;
  onClose: () => void;
  market: {
    question: string;
    side: "Yes" | "No";
  } | null;
}

export const BetModal: React.FC<BetModalProps> = ({ isOpen, onClose, market }) => {
  const [amount, setAmount] = useState("10");

  if (!market) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
          />

          {/* Modal */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-[#12121A] border-t border-white/5 rounded-t-[40px] p-8 z-[101] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-col gap-8">
              {/* Header */}
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-2">
                   <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs">
                      <Flame className="w-4 h-4" />
                      Placing Prediction
                   </div>
                   <h3 className="text-2xl font-bold text-white font-syne leading-tight">
                      {market.question}
                   </h3>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all"
                >
                  <X className="w-6 h-6 text-white/40" />
                </button>
              </div>

              {/* Side Selection Indicator */}
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${market.side === 'Yes' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                   {market.side === 'Yes' ? <TrendingUp className="w-6 h-6" /> : <TrendingUp className="w-6 h-6 rotate-180" />}
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[10px] font-black uppercase tracking-widest">Sentiment</span>
                  <span className={`text-xl font-black ${market.side === 'Yes' ? 'text-green-500' : 'text-red-500'}`}>
                    {market.side === 'Yes' ? 'BULLISH (YES)' : 'BEARISH (NO)'}
                  </span>
                </div>
              </div>

              {/* Input Area */}
              <div className="flex flex-col gap-4">
                 <div className="flex justify-between items-end">
                    <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Amount (PRND)</span>
                    <span className="text-white/60 text-xs flex items-center gap-1">
                       <Wallet className="w-3 h-3" />
                       Balance: 1,240.00
                    </span>
                 </div>
                 <div className="relative">
                    <input 
                      type="number" 
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-white/5 border-2 border-white/10 rounded-3xl p-6 text-4xl font-black text-white focus:outline-none focus:border-primary/50 transition-all font-syne"
                    />
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-2">
                       <button className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold text-white transition-all">MAX</button>
                    </div>
                 </div>
              </div>

              {/* Payout Projection */}
              <div className="glass-card !bg-white/[0.02] p-6 flex flex-col gap-4">
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-white/40 font-bold">Estimated Payout</span>
                    <span className="text-green-500 font-black text-lg">~ {parseFloat(amount || "0") * 1.85} PRND</span>
                 </div>
                 <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-secondary w-[65%]" />
                 </div>
                 <div className="flex justify-between text-[10px] font-black text-white/20 uppercase tracking-widest">
                    <span>Low Reward</span>
                    <span>High Probability degen win</span>
                 </div>
              </div>

              {/* CTA */}
              <button 
                onClick={() => {
                  console.log("Placing bet...");
                  onClose();
                }}
                className="btn-primary !py-6 text-xl tracking-widest uppercase shadow-[0_0_30px_rgba(255,59,92,0.4)]"
              >
                Confirm Prediction
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
