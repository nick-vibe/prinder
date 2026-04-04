"use client";

import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { TrendingUp, TrendingDown, Info } from "lucide-react";

interface SwipeCardProps {
  id: string;
  question: string;
  sideA: string;
  sideB: string;
  imageUrl: string;
  onSwipe: (direction: "left" | "right") => void;
}

export const SwipeCard: React.FC<SwipeCardProps> = ({
  question,
  sideA,
  sideB,
  imageUrl,
  onSwipe,
}) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  
  const yesOpacity = useTransform(x, [50, 150], [0, 1]);
  const noOpacity = useTransform(x, [-150, -50], [1, 0]);

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 100) {
      onSwipe("right");
    } else if (info.offset.x < -100) {
      onSwipe("left");
    }
  };

  return (
    <motion.div
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute w-full max-w-[400px] aspect-[3/4] glass-card cursor-grab active:cursor-grabbing select-none overflow-hidden"
    >
      {/* Background Image/Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 z-10" />
      <img
        src={imageUrl}
        alt="Market"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Swipe Indicators */}
      <motion.div 
        style={{ opacity: yesOpacity }}
        className="absolute top-10 left-10 z-20 border-4 border-green-500 text-green-500 font-black text-4xl px-4 py-2 rounded-xl rotate-[-12deg]"
      >
        YES
      </motion.div>
      
      <motion.div 
        style={{ opacity: noOpacity }}
        className="absolute top-10 right-10 z-20 border-4 border-red-500 text-red-500 font-black text-4xl px-4 py-2 rounded-xl rotate-[12deg]"
      >
        NO
      </motion.div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 z-20 flex flex-col gap-4">
        <div className="flex items-center gap-2 text-white/60 text-sm font-medium uppercase tracking-widest">
           <TrendingUp className="w-4 h-4 text-primary" />
           Live Market
        </div>
        
        <h2 className="text-3xl font-bold text-white leading-tight font-syne">
          {question}
        </h2>

        <div className="flex justify-between items-center mt-4">
          <div className="flex flex-col">
            <span className="text-white/40 text-xs uppercase font-bold tracking-tighter">Volume</span>
            <span className="text-white font-bold text-lg">$14,204</span>
          </div>
          <button className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
            <Info className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
