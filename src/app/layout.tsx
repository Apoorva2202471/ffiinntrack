import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/ui/Sidebar";
import Header from "@/components/ui/Header";

export const metadata: Metadata = {
  title: "FinTrack — AI-Powered Finance Dashboard",
  description: "Your intelligent personal finance and budget dashboard with AI-powered insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-inter antialiased bg-obsidian text-white min-h-screen">
        {/* Background Mesh Gradient */}
        <div className="bg-mesh" />

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="md:ml-[240px] relative z-10 min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 p-4 md:p-6 pb-24 md:pb-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
