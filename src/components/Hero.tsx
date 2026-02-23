
"use client";

import { ArrowRight, ShieldCheck, TrendingUp, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-bg")?.imageUrl;

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-background">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/4" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-10 animate-fade-in-up">
            <div className="space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/20 font-black px-4 py-1 uppercase tracking-[0.2em] text-[10px] mb-4">
                <ShieldCheck className="h-3 w-3 mr-2" />
                Authorized National Development Scheme
              </Badge>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-foreground tracking-tighter leading-[0.9] lg:leading-[0.85]">
                EMPOWERING <br />
                <span className="text-primary">THE NATION</span> <br />
                THROUGH UNITY.
              </h1>
              
              <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl font-light">
                Join the Dahab Shiil Unified Investment Program—the central institutional framework for strategic citizen participation in high-impact national infrastructure.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="h-14 px-8 text-sm font-black uppercase tracking-widest bg-primary hover:bg-primary/90 rounded-xl shadow-xl shadow-primary/20 group">
                <Link href="/#portal">
                  Access Portal
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 text-sm font-black uppercase tracking-widest border-border hover:bg-muted rounded-xl">
                <Link href="/about">Institutional Profile</Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-primary uppercase tracking-widest">Efficiency</p>
                <p className="text-xl font-bold text-foreground">48 HRS</p>
                <p className="text-[9px] text-muted-foreground font-medium uppercase">Maturity Cycle</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-primary uppercase tracking-widest">Security</p>
                <p className="text-xl font-bold text-foreground">TREASURY</p>
                <p className="text-[9px] text-muted-foreground font-medium uppercase">Secured Assets</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-primary uppercase tracking-widest">Status</p>
                <p className="text-xl font-bold text-foreground">UNIFIED</p>
                <p className="text-[9px] text-muted-foreground font-medium uppercase">National Scheme</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative animate-fade-in">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-background aspect-[4/5] lg:aspect-square">
              <Image 
                src={heroImage || ""} 
                alt="Institutional Authority" 
                fill
                className="object-cover"
                priority
                data-ai-hint="Somalia Mogadishu"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="glass-morphism p-6 rounded-2xl space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg">
                      <Landmark className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-primary">Official Status</p>
                      <p className="text-sm font-bold text-foreground">Treasury Authenticated</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative float element */}
            <div className="absolute -top-6 -right-6 h-24 w-24 bg-accent rounded-2xl flex items-center justify-center shadow-xl shadow-accent/20 rotate-12 hidden md:flex">
              <TrendingUp className="h-10 w-10 text-accent-foreground" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
