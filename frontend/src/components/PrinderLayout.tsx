"use client";

import React from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

interface PrinderLayoutProps {
  children: React.ReactNode;
}

export const PrinderLayout: React.FC<PrinderLayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 lg:ml-[240px] flex flex-col">
        <TopBar />
        <main className="flex-1 mt-20 p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
