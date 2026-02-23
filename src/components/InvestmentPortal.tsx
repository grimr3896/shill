"use client";

import { ArrowRight, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { TIERS } from "@/lib/tiers";

export function InvestmentPortal() {
  const formatSOS = (val: number) => new Intl.NumberFormat().format(val);

  return (
    <section id="portal" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 font-bold px-6 py-1.5 uppercase tracking-widest text-[10px]">
            National Development Scheme
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black text-foreground mb-6 tracking-tighter leading-tight">
            DAHAB INVESTMENT <br className="hidden md:block" /> PORTAL
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto font-light">
            Strategic citizen contributions driving national progress. Select your commitment tier to begin.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TIERS.map((tier) => (
              <Link
                key={tier.id}
                href={`/invest/${tier.id}`}
                className={cn(
                  "group relative p-8 rounded-[1.5rem] border border-border transition-all duration-300 bg-card hover:border-primary/40 hover:shadow-2xl flex flex-col justify-between overflow-hidden"
                )}
              >
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-5 -rotate-12 transition-all duration-300 group-hover:-translate-y-2 group-hover:translate-x-2">
                   <TrendingUp className="h-20 w-20 text-primary" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                      {tier.label}
                    </span>
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                       <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                  
                  <div className="space-y-1 mb-10">
                    <p className="text-3xl font-black text-foreground tracking-tighter">
                      {formatSOS(tier.invest)} <span className="text-base font-bold opacity-30 tracking-normal">SOS</span>
                    </p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Principal Investment</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Projected Return</p>
                    <p className="text-xl font-black text-secondary tracking-tight">{formatSOS(tier.returns)} SOS</p>
                  </div>
                  <div className="px-2.5 py-0.5 rounded-md bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-black">
                    {tier.multiplier}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}