
"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturedAuctions } from "@/components/FeaturedAuctions";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <FeaturedAuctions />

      {/* Simple Footer for Alpha */}
      <footer className="border-t border-border py-12 text-center text-sm text-muted-foreground">
        <p>© 2026 Stich Reverse Auctions. All rights reserved.</p>
        <p className="mt-2">Alpha Version 0.1.0</p>
      </footer>
    </main>
  );
}
