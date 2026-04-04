"use client";

import React from "react";
import { Trophy, Medal, Flame } from "lucide-react";

const TOP_PLAYERS = [
  { rank: 1, name: "DegenKing", score: 14200, winRate: "82%", avatar: "🔥" },
  { rank: 2, name: "BullishBob", score: 9800, winRate: "75%", avatar: "🐂" },
  { rank: 3, name: "Shorty", score: 8500, winRate: "68%", avatar: "🐻" },
  { rank: 4, name: "CryptoChef", score: 7200, winRate: "62%", avatar: "👨‍🍳" },
  { rank: 5, name: "AlphaSeeker", score: 6800, winRate: "59%", avatar: "🕵️" },
];

export const Leaderboard: React.FC = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Trophy className="w-10 h-10 text-primary" />
        <h2 className="text-4xl font-black text-white font-syne uppercase">Top Prinders</h2>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.02]">
              <th className="px-8 py-6 text-white/40 text-[10px] font-black uppercase tracking-widest">Rank</th>
              <th className="px-8 py-6 text-white/40 text-[10px] font-black uppercase tracking-widest">User</th>
              <th className="px-8 py-6 text-white/40 text-[10px] font-black uppercase tracking-widest">Score</th>
              <th className="px-8 py-6 text-white/40 text-[10px] font-black uppercase tracking-widest">Win Rate</th>
            </tr>
          </thead>
          <tbody>
            {TOP_PLAYERS.map((player) => (
              <tr 
                key={player.name}
                className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors group"
              >
                <td className="px-8 py-6">
                  {player.rank <= 3 ? (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-black ${
                      player.rank === 1 ? 'bg-primary' : player.rank === 2 ? 'bg-secondary' : 'bg-orange-500'
                    }`}>
                      {player.rank}
                    </div>
                  ) : (
                    <span className="text-white/40 font-bold ml-2">{player.rank}</span>
                  )}
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-xl grayscale group-hover:grayscale-0 transition-all">
                      {player.avatar}
                    </div>
                    <span className="text-white font-bold">{player.name}</span>
                    {player.rank === 1 && <Flame className="w-4 h-4 text-primary animate-pulse" />}
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className="text-white font-black font-syne">{player.score.toLocaleString()}</span>
                </td>
                <td className="px-8 py-6">
                  <span className="text-green-500 font-bold">{player.winRate}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
