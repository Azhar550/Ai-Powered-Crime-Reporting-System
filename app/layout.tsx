import type { Metadata } from "next";
import "./globals.css";
import React from "react";
import Navbar from "@/components/Navbar";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "SafeReport - Anonmyous Crime Reporting App",
  description: "securely and Anonmously Report Crimes to law enforcement ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground selection:bg-sky-500/20">
        <Providers>
          <div className="relative min-h-screen bg-white dark:bg-black transition-colors">
            <div className="fixed inset-0 -z-10 min-h-screen">
              <div className="absolute inset-0 h-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.03),transparent_50%)] transition-colors" />
              <div className="absolute inset-0 h-full bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.12),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.04),transparent_70%)] transition-colors" />
              <div className="bg-aurora absolute inset-0">
                <span className="aurora-blob aurora-1" />
                <span className="aurora-blob aurora-2" />
                <span className="aurora-blob aurora-3" />
              </div>
              <div className="absolute inset-0 bg-grid-animated" />
            </div>

            <Navbar />
            <main className="pt-16">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
