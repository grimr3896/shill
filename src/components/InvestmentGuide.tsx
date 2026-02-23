
"use client";

import { ListChecks, Send, UserCheck, ClipboardCheck } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function InvestmentGuide() {
  const steps = [
    {
      title: "Selection",
      description: "Identify the tier that best aligns with your commitment to national infrastructure development.",
      icon: <ListChecks className="h-5 w-5 text-primary" />,
    },
    {
      title: "Transmission",
      description: "Transfer funds via Dahabshiil or major mobile providers to our unified treasury account: 0794534146.",
      icon: <Send className="h-5 w-5 text-primary" />,
    },
    {
      title: "Authentication",
      description: "Ensure your Full Name is clearly stated in the reference field to facilitate immediate verification.",
      icon: <UserCheck className="h-5 w-5 text-primary" />,
    },
    {
      title: "Confirmation",
      description: "Submit your digital record through our portal to finalize the administrative tracking process.",
      icon: <ClipboardCheck className="h-5 w-5 text-primary" />,
    },
  ];

  const guideImage = PlaceHolderImages.find((img) => img.id === "national-progress")?.imageUrl;

  return (
    <section id="guide" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-0 right-0 noise-pattern inset-0 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <div className="space-y-10">
              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Official Protocol</h3>
                <h2 className="text-3xl md:text-5xl font-black text-foreground tracking-tighter">Participation Framework</h2>
                <p className="text-muted-foreground text-lg leading-relaxed font-light">
                  Follow the institutional process to ensure your contribution is accurately recorded within the national development database.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {steps.map((step, index) => (
                  <div key={index} className="p-6 rounded-2xl bg-background border border-border hover:border-primary/20 transition-all duration-300 group shadow-sm">
                    <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                    <h4 className="text-base font-bold text-foreground mb-2 tracking-tight">{step.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-background aspect-[4/5]">
                <Image 
                  src={guideImage || ""} 
                  alt="National Development" 
                  fill
                  className="object-cover"
                  data-ai-hint="national development"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                   <div className="p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-lg space-y-3">
                      <div className="flex gap-1.5">
                        {[1,2,3,4,5].map(i => <div key={i} className="h-1 w-6 rounded-full bg-primary/20" />)}
                      </div>
                      <p className="text-[9px] font-bold text-primary uppercase tracking-widest">Institutional Progress</p>
                      <p className="text-base font-bold text-foreground leading-tight">Securing the economic future of the nation.</p>
                   </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
