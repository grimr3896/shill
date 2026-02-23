
"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Lock, FileText, Share2, Database } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-4 mb-12">
            <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Data Protection</h3>
            <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tighter">Your Privacy Matters</h1>
          </div>

          <div className="prose prose-neutral max-w-none text-muted-foreground text-lg leading-relaxed font-light space-y-8">
            <p>
              We value your privacy and handle all submitted information with strict institutional confidentiality. The platform collects only the essential information required to verify and track your investment contribution:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
              {[
                { title: "Full Name", icon: <FileText className="h-4 w-4" /> },
                { title: "Mobile Money Number", icon: <Lock className="h-4 w-4" /> },
                { title: "Selected Investment Tier", icon: <Database className="h-4 w-4" /> },
                { title: "Investment Amount", icon: <Share2 className="h-4 w-4" /> }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl border border-border bg-muted/20">
                  <div className="text-primary">{item.icon}</div>
                  <span className="text-sm font-bold text-foreground">{item.title}</span>
                </div>
              ))}
            </div>

            <div className="space-y-6 pt-8 border-t border-border">
              <h4 className="text-xl font-black text-foreground tracking-tight uppercase text-xs tracking-widest text-primary">Protection Protocols</h4>
              <ul className="space-y-4 text-base">
                <li className="flex gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>Personal and financial data is secured via end-to-end encryption protocols.</span>
                </li>
                <li className="flex gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>All submissions are used exclusively for official investment tracking and administrative verification.</span>
                </li>
                <li className="flex gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>We do not share your information with any third-party commercial entities.</span>
                </li>
                <li className="flex gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>The platform uses institutional-grade analytics solely to enhance system performance and security.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
