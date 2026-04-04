import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import { PrinderLayout } from "@/components/PrinderLayout";
import { Providers } from "@/components/Providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });

export const metadata: Metadata = {
  title: "Prinder | Swipe, Predict, Win",
  description: "The ultimate Tinder-style prediction market powered by GenLayer AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${syne.variable} antialiased`}>
        <Providers>
          <PrinderLayout>
            {children}
          </PrinderLayout>
        </Providers>
      </body>
    </html>
  );
}
