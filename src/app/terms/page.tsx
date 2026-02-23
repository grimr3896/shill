
"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AlertTriangle, Info } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-4 mb-12">
            <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Governance</h3>
            <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tighter">Terms of Use</h1>
          </div>

          <div className="space-y-12 text-muted-foreground text-lg leading-relaxed font-light">
            <div className="bg-primary/5 border border-primary/10 p-6 rounded-2xl flex gap-4 items-start mb-10">
              <Info className="h-6 w-6 text-primary shrink-0" />
              <p className="text-sm italic font-medium">
                By utilizing this portal, you acknowledge and agree to the following institutional terms governing the Dahab Shiil Unified Investment Program.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10">
              {[
                {
                  title: "Unified Framework",
                  content: "All investment amounts and projected returns are governed by the National Development Council and are subject to the official growth multipliers."
                },
                {
                  title: "Transmission Protocol",
                  content: "All contributions are transmitted via authorized mobile money channels. Participants must ensure all transfers are directed to the official treasury number."
                },
                {
                  title: "Mature Returns",
                  content: "Projected returns are calculated based on the successful implementation of the unified development scheme and are disbursed within the stipulated duration."
                },
                {
                  title: "Participant Responsibility",
                  content: "Users are responsible for providing accurate personal details and transfer references to ensure successful institutional tracking."
                },
                {
                  title: "Institutional Liability",
                  content: "The Dahab Shiil Investment Program maintains full administrative oversight for all contributions recorded through this official portal."
                }
              ].map((item, i) => (
                <div key={i} className="space-y-3 pb-8 border-b border-border last:border-0">
                  <h4 className="text-base font-black text-foreground tracking-tight uppercase text-xs tracking-widest text-primary">
                    {item.title}
                  </h4>
                  <p className="text-base leading-relaxed">{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
