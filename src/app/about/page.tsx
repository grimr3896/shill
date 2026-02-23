
"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ShieldCheck, Target, Eye, BookOpen } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(img => img.id === "infrastructure")?.imageUrl;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="relative h-64 md:h-80 w-full mb-12 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-background">
            <Image 
              src={aboutImage || ""} 
              alt="National Infrastructure" 
              fill 
              className="object-cover"
              data-ai-hint="modern infrastructure"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>

          <div className="space-y-4 mb-12">
            <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Institutional Profile</h3>
            <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tighter">About Dahab Shiil Investment Program</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-8 space-y-8">
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed font-light">
                <p>
                  Welcome to the Dahab Shiil Unified Investment Program — the central institutional framework for public participation in high-impact national development projects.
                </p>
                <p>
                  Our platform is engineered to facilitate strategic growth through a transparent and secure tiered investment system. By pooling national resources, we drive progress in infrastructure, energy, and agriculture, ensuring long-term economic stability for all participants.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
                {[
                  {
                    title: "Transparency",
                    desc: "Full visibility into investment tiers, development projects, and projected returns.",
                    icon: <Eye className="h-5 w-5 text-primary" />
                  },
                  {
                    title: "Accessibility",
                    desc: "A streamlined portal optimized for seamless mobile money integration and user participation.",
                    icon: <Target className="h-5 w-5 text-primary" />
                  },
                  {
                    title: "Security",
                    desc: "Rigorous treasury protocols ensure all manual transmissions are accurately authenticated and tracked.",
                    icon: <ShieldCheck className="h-5 w-5 text-primary" />
                  },
                  {
                    title: "National Purpose",
                    desc: "Dedicated to building a resilient economic future through collective citizen investment.",
                    icon: <BookOpen className="h-5 w-5 text-primary" />
                  }
                ].map((principle, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-muted/30 border border-border space-y-4">
                    <div className="h-10 w-10 rounded-xl bg-background border border-border flex items-center justify-center">
                      {principle.icon}
                    </div>
                    <h4 className="font-bold text-foreground">{principle.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{principle.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 space-y-6">
              <div className="p-8 rounded-[2rem] bg-primary text-primary-foreground shadow-xl">
                <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-4">Official Status</p>
                <h4 className="text-xl font-black mb-4 leading-tight tracking-tight">Institutional Investment Portal</h4>
                <p className="text-xs text-white/70 leading-relaxed font-light italic">
                  This system serves as the official administrative interface for the Unified Investment Framework.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
