
"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Scale, Copyright, Briefcase } from "lucide-react";

export default function LicensingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-4 mb-12">
            <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Legal Framework</h3>
            <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tighter">Licensing & Intellectual Property</h1>
          </div>

          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="p-6 rounded-2xl bg-muted/30 border border-border space-y-4">
                  <Copyright className="h-5 w-5 text-primary" />
                  <h4 className="font-bold text-foreground">Copyright</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    All content on this platform, including text, tables, icons, and design elements, is strictly copyrighted by the Dahab Shiil Investment Program.
                  </p>
               </div>
               <div className="p-6 rounded-2xl bg-muted/30 border border-border space-y-4">
                  <Scale className="h-5 w-5 text-primary" />
                  <h4 className="font-bold text-foreground">Usage License</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Access and usage of this portal are governed by the National Development Authority and the Unified Investment Framework.
                  </p>
               </div>
               <div className="p-6 rounded-2xl bg-muted/30 border border-border space-y-4">
                  <Briefcase className="h-5 w-5 text-primary" />
                  <h4 className="font-bold text-foreground">Commercial Restriction</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Unauthorized replication, commercial exploitation, or distribution of this portal's content is strictly prohibited.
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
