"use client";

import React from "react";
import { PrivyProvider } from "@privy-io/react-auth";
import { http, createConfig, WagmiProvider } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export const wagmiConfig = createConfig({
  chains: [baseSepolia],
  transports: {
    [baseSepolia.id]: http(),
  },
});

export const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <PrivyProvider
      appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || "insert-your-privy-app-id"}
      config={{
        appearance: {
          theme: "dark",
          accentColor: "#FF3B5C",
          showWalletLoginFirst: true,
        },
        loginMethods: ["wallet", "google", "twitter"],
        defaultChain: baseSepolia,
        supportedChains: [baseSepolia],
      }}
    >
      <WagmiProvider config={wagmiConfig}>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </WagmiProvider>
    </PrivyProvider>
  );
};
