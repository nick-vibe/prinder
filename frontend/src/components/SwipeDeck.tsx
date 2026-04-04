"use client";

import React, { useState } from "react";
import { SwipeCard } from "./SwipeCard";
import { AnimatePresence } from "framer-motion";
import { BetModal } from "./BetModal";

const MOCK_MARKETS = [
  {
    id: "1",
    question: "Will ETH price be above $4,000 in 24 hours?",
    sideA: "Yes",
    sideB: "No",
    imageUrl: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "2",
    question: "Will Bitcoin break $100,000 by tomorrow midnight?",
    sideA: "Yes",
    sideB: "No",
    imageUrl: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "3",
    question: "Will Solana flip Ethereum in 24h DEX volume?",
    sideA: "Yes",
    sideB: "No",
    imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1000&auto=format&fit=crop",
  },
];

export const SwipeDeck: React.FC = () => {
  const [markets, setMarkets] = useState(MOCK_MARKETS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMarket, setSelectedMarket] = useState<{ question: string; side: "Yes" | "No" } | null>(null);

  const handleSwipe = (direction: "left" | "right") => {
    const market = markets[currentIndex];
    setSelectedMarket({
      question: market.question,
      side: direction === "right" ? "Yes" : "No"
    });
    setIsModalOpen(true);
  };

  return (
    <div className="relative w-full h-[600px] flex items-center justify-center">
      <AnimatePresence>
        {markets.slice(currentIndex, currentIndex + 2).reverse().map((market, index) => (
          <SwipeCard
            key={market.id}
            {...market}
            onSwipe={handleSwipe}
          />
        ))}

        {currentIndex >= markets.length && (
          <div className="flex flex-col items-center gap-4 text-center p-8 glass-card max-w-[400px]">
            <h3 className="text-2xl font-bold text-white">All caught up! 🔥</h3>
            <p className="text-white/60">Our AI is cooking up more markets as we speak. Check back in a few!</p>
            <button 
              onClick={() => setCurrentIndex(0)}
              className="btn-primary mt-4"
            >
              Refresh Deck
            </button>
          </div>
        )}
      </AnimatePresence>

      <BetModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setCurrentIndex((prev) => prev + 1);
        }}
        market={selectedMarket}
      />
    </div>
  );
};
