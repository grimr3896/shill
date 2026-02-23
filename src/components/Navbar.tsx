"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-all duration-300 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <span className="text-xl font-black tracking-tighter text-foreground font-headline">
            DAHAB SHIIL
            <span className="block text-[8px] uppercase tracking-[0.4em] text-primary/80 font-bold mt-0.5">
              UNIFIED PROGRAM
            </span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/#portal" className="text-[10px] font-black text-muted-foreground hover:text-primary uppercase tracking-[0.2em] transition-all">
            Investment Portal
          </Link>
          <Link href="/#guide" className="text-[10px] font-black text-muted-foreground hover:text-primary uppercase tracking-[0.2em] transition-all">
            Protocol Guide
          </Link>
          <div className="h-6 w-px bg-border mx-2" />
          <div className="px-4 py-1.5 rounded-full border border-primary/20 text-[9px] font-black text-primary uppercase tracking-widest bg-primary/5">
            TREASURY SECURED
          </div>
        </div>
      </div>
    </nav>
  );
}