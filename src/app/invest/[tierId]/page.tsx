
"use client";

import { use } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TIERS } from "@/lib/tiers";
import { 
  Copy, 
  TrendingUp, 
  Calendar, 
  Info, 
  ChevronLeft,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useState } from "react";

export default function TierInstructionPage({ params }: { params: Promise<{ tierId: string }> }) {
  const { tierId } = use(params);
  const tier = TIERS.find(t => t.id === parseInt(tierId));
  const [trackingMode, setTrackingMode] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!tier) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="text-center space-y-4">
          <AlertCircle className="h-16 w-16 text-destructive mx-auto" />
          <h1 className="text-2xl font-bold">Tier Not Found</h1>
          <p className="text-muted-foreground">The investment tier you are looking for does not exist.</p>
          <Button asChild variant="outline">
            <Link href="/#portal">Back to Portal</Link>
          </Button>
        </div>
      </div>
    );
  }

  const formatSOS = (val: number) => new Intl.NumberFormat().format(val);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: `${text} copied to clipboard`,
    });
  };

  const portalImage = PlaceHolderImages.find(img => img.id === "mobile-payment")?.imageUrl;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <Link 
            href="/#portal" 
            className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-primary/70 transition-colors mb-8 uppercase tracking-widest"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Portal
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Summary Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-8 rounded-[2rem] bg-primary text-primary-foreground shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <TrendingUp className="h-24 w-24" />
                </div>
                <Badge className="bg-white/20 text-white mb-6 border-transparent font-bold">
                  {tier.label} SELECTED
                </Badge>
                <div className="space-y-1 mb-8">
                  <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Your Investment</p>
                  <p className="text-4xl font-black">{formatSOS(tier.invest)} SOS</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold text-white/60 uppercase tracking-widest">Projected Return</p>
                    <p className="text-xl font-bold">{formatSOS(tier.returns)} SOS</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold text-white/60 uppercase tracking-widest">Growth</p>
                    <p className="text-xl font-bold text-accent">{tier.multiplier}</p>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-2 text-[10px] italic">
                  <Calendar className="h-3 w-3" />
                  Duration: {tier.duration}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-muted/30 border border-border">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2 text-sm uppercase tracking-tight">
                  <CheckCircle2 className="h-4 w-4 text-secondary" />
                  Program Benefits
                </h3>
                <ul className="space-y-3">
                  {[
                    "Direct National Impact",
                    "Asset-Backed Security",
                    "Quarterly Progress Reports",
                    "Fixed Mature Date"
                  ].map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="h-1 w-1 rounded-full bg-primary" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Instruction Main */}
            <div className="lg:col-span-7">
              <Card className="border-border shadow-xl overflow-hidden rounded-[2rem]">
                <div className="relative h-40 w-full overflow-hidden">
                  <Image 
                    src={portalImage || ""} 
                    alt="Mobile Payment Process"
                    fill
                    className="object-cover"
                    data-ai-hint="mobile payment"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                  <div className="absolute bottom-6 left-8">
                    <CardTitle className="text-2xl font-black text-foreground tracking-tighter">Payment Instructions</CardTitle>
                  </div>
                </div>
                
                <CardContent className="p-8 space-y-6">
                  <div className="space-y-4 p-6 rounded-2xl bg-muted/50 border border-border">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-[9px] font-bold text-primary uppercase mb-1 tracking-widest">Receiving Number</p>
                        <p className="text-2xl font-black text-foreground tracking-tighter">0794534146</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => copyToClipboard("0794534146")}
                        className="text-primary hover:bg-primary/5"
                      >
                        <Copy className="h-5 w-5" />
                      </Button>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <p className="text-[9px] font-bold text-muted-foreground uppercase mb-1 tracking-widest">Reference Name</p>
                      <div className="flex justify-between items-center">
                        <p className="text-lg font-bold text-foreground">Judith Kurgat</p>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => copyToClipboard("Judith Kurgat")}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-primary/5 p-4 rounded-xl flex gap-3 items-start border border-primary/10">
                    <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground leading-relaxed italic">
                      "Send exactly <strong>{formatSOS(tier.invest)} SOS</strong> via mobile money to <strong>0794534146</strong> with your <strong>full name</strong> as reference."
                    </p>
                  </div>

                  <div className="space-y-6 pt-4">
                    {!submitted ? (
                      <>
                        <Button 
                          onClick={() => setTrackingMode(!trackingMode)}
                          className="w-full h-12 text-sm font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg rounded-xl"
                        >
                          {trackingMode ? "Hide Form" : "Submit Payment Record"}
                        </Button>

                        {trackingMode && (
                          <div className="pt-6 border-t border-border animate-fade-in space-y-4">
                            <p className="text-[9px] font-bold text-primary uppercase mb-4 tracking-widest">Payment Tracking</p>
                            <div className="grid grid-cols-1 gap-4">
                              <div className="space-y-1.5">
                                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Full Name</Label>
                                <Input placeholder="Enter name used in transfer" className="bg-background border-border" />
                              </div>
                              <div className="space-y-1.5">
                                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Mobile Number</Label>
                                <Input placeholder="07XXXXXXXX" className="bg-background border-border" />
                              </div>
                            </div>
                            <Button 
                              variant="outline" 
                              className="w-full border-primary/20 text-primary hover:bg-primary/5 rounded-xl text-xs font-bold"
                              onClick={() => {
                                setSubmitted(true);
                                toast({ title: "Record Received", description: "Our treasury team will verify your transfer." });
                              }}
                            >
                              Confirm Submission
                            </Button>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="p-8 rounded-2xl bg-secondary/5 border border-secondary/20 flex flex-col items-center text-center space-y-4 animate-fade-in">
                        <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground shadow-md">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-lg font-bold text-foreground uppercase tracking-tight">Record Submitted</h4>
                          <p className="text-xs text-muted-foreground">Our treasury team will verify your transfer shortly.</p>
                        </div>
                        <Button 
                           variant="ghost" 
                           onClick={() => {
                             setSubmitted(false);
                             setTrackingMode(false);
                           }}
                           className="text-[10px] font-bold text-primary hover:text-primary/70 uppercase tracking-widest"
                        >
                          Submit another record
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
