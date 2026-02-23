
"use client";

import { ShieldCheck, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border text-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 pb-12 border-b border-border">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span className="text-lg font-black tracking-tighter text-foreground font-headline">
                DAHAB SHIIL
              </span>
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed max-w-xs">
              Official institutional investment platform driving national development and economic resilience through strategic citizen contributions.
            </p>
            <div className="flex gap-3">
              {[1,2,3].map(i => (
                <div key={i} className="h-8 w-8 rounded-lg bg-background border border-border flex items-center justify-center hover:bg-muted transition-colors cursor-pointer">
                  <div className="w-4 h-4 bg-muted-foreground/20 rounded-sm" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-bold text-[10px] uppercase tracking-widest text-primary mb-6">Explore</h5>
            <ul className="space-y-3 text-xs text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Program</Link></li>
              <li><Link href="/#guide" className="hover:text-primary transition-colors">Protocol Guide</Link></li>
              <li><Link href="/#portal" className="hover:text-primary transition-colors">Investment Portal</Link></li>
              <li><Link href="/licensing" className="hover:text-primary transition-colors">Licensing & Property</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-[10px] uppercase tracking-widest text-primary mb-6">Contact</h5>
            <ul className="space-y-3 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-3 w-3 text-primary/60" />
                treasury@dahabshiil-invest.gov
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-3 w-3 text-primary/60" />
                Treasury District, Headquarters
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-[10px] uppercase tracking-widest text-primary mb-6">Updates</h5>
            <p className="text-xs text-muted-foreground mb-4">Subscribe to institutional news.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-background border border-border rounded-lg px-3 py-2 text-xs w-full focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button className="bg-primary px-4 py-2 rounded-lg text-[9px] font-black text-primary-foreground hover:bg-primary/90 transition-colors uppercase">
                JOIN
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-muted-foreground">
          <p>© 2025 Dahab Shiil Unified Investment Program. Official Portal.</p>
          <div className="flex gap-6 font-bold uppercase tracking-widest">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
          </div>
          <p className="italic opacity-50">
            Institutional protocol active. Treasury district authenticated.
          </p>
        </div>
      </div>
    </footer>
  );
}
