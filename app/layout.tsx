import type { Metadata } from "next";
import "../styles/globals.css";
import BackgroundAnimation from "@/components/BackgroundAnimation";
import WaveAnimation from "@/components/WaveAnimation";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ComplianceFlow — Compliance done beautifully",
  description: "Automate, visualize, and stay audit-ready",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-950 to-zinc-950 text-metallic-50 antialiased">
        <ThemeProvider>
          <BackgroundAnimation />
          <WaveAnimation />
          <nav className="fixed top-0 w-full z-50 bg-metallic-900/70 backdrop-blur-lg border-b border-metallic-700/40">
          <div className="max-w-7xl mx-auto px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-lg font-bold font-display tracking-tight">
                <span className="gradient-text-metallic">ComplianceFlow</span>
                <span className="text-[0.75rem] leading-none text-metallic-300">
                  by <a href="https://exzlr.com" target="_blank" rel="noopener noreferrer" className="link-exzlr">exzlr</a>
                </span>
              </div>
              <div className="hidden lg:flex items-center gap-6">
                <Link href="/" className="text-metallic-300 hover:text-metallic-100 transition-all duration-300 font-medium hover:scale-105">
                  Home
                </Link>
                <Link href="/about" className="text-metallic-300 hover:text-metallic-100 transition-all duration-300 font-medium hover:scale-105">
                  About
                </Link>
                <Link href="/services" className="text-metallic-300 hover:text-metallic-100 transition-all duration-300 font-medium hover:scale-105">
                  Services
                </Link>
                <Link href="/blog" className="text-metallic-300 hover:text-metallic-100 transition-all duration-300 font-medium hover:scale-105">
                  Blog
                </Link>
                <Link href="/faq" className="text-metallic-300 hover:text-metallic-100 transition-all duration-300 font-medium hover:scale-105">
                  FAQ
                </Link>
                <Link href="/contact" className="text-metallic-300 hover:text-metallic-100 transition-all duration-300 font-medium hover:scale-105">
                  Contact
                </Link>
                <Link href="/login" className="text-metallic-300 hover:text-metallic-100 transition-all duration-300 font-medium hover:scale-105">
                  Login
                </Link>
                <Link href="/signup" className="bg-gradient-to-r from-accent-600 to-cyber-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-glow-lg transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 metallic-button">
                  Sign Up
                </Link>
                <Link href="/dashboard" className="chrome-surface text-metallic-100 px-4 py-2 rounded-lg border border-chrome-600/40 hover:border-chrome-500/60 transition-all duration-300 font-medium hover:scale-105 hover:-translate-y-0.5">
                  Dashboard
                </Link>
              </div>
              
              {/* Mobile menu button */}
              <div className="lg:hidden">
                <button className="text-metallic-300 hover:text-metallic-100 transition-colors duration-300 p-2 rounded-lg hover:bg-metallic-800/50">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </nav>
        <main className="pt-16 relative z-10">
          {children}
        </main>
        <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
