"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  BrainCircuit, 
  Sparkles, 
  TrendingUp, 
  ShieldAlert, 
  Zap, 
  ArrowRight,
  ChevronRight,
  Info,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const riskEntities = [
  { name: "John Doe (Analyst)", score: 92, type: "User", risk: "Impossible Travel", status: "CRITICAL" },
  { name: "WS-ADMIN-04", score: 85, type: "Endpoint", risk: "Unusual Port Scanning", status: "HIGH" },
  { name: "192.168.45.12", score: 78, type: "IP", risk: "Suspicious Auth Failures", status: "HIGH" },
  { name: "HR-SERVER-MAIN", score: 64, type: "Server", risk: "Late Night Access", status: "MEDIUM" },
  { name: "Backup-Cloud-01", score: 45, type: "Cloud", risk: "Large Data Transfer", status: "MEDIUM" },
];

export default function AIInsightsPage() {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1400px] mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
                  <BrainCircuit className="w-8 h-8 text-primary" /> AI Insights Engine
                </h1>
                <p className="text-muted-foreground text-sm mt-1">Autonomous threat analysis, anomaly narrative, and predictive risk scoring.</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/50 text-[10px] animate-pulse">
                  ML MODELS: OPTIMIZED
                </Badge>
                <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Sparkles className="w-4 h-4" /> Regenerate Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Daily Threat Briefing */}
              <Card className="xl:col-span-2 glass border-border/40 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <BrainCircuit className="w-48 h-48" />
                </div>
                <CardHeader>
                  <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" /> Daily AI Threat Briefing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                    <p className="text-sm leading-relaxed text-foreground/90 font-medium italic">
                      &quot;Analysis of the last 24 hours indicates a 12% increase in targeted phishing campaigns originating from known APT29 infrastructures. We have also detected a statistically significant anomaly in the AuthServer logs, specifically regarding impossible travel events for Tier-2 administrators. Recommendation: Increase monitoring on Sector 7 and force password resets for the identified accounts.&quot;
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Anomaly Narratives</h4>
                      {[
                        { title: "Unusual Port Scanning", desc: "Workstation-04 is scanning port 445 on the HR network, which is atypical for this asset's behavior profile." },
                        { title: "Late Night Data Transfer", desc: "A large outbound transfer (12GB) was detected from the main DB server at 03:12 AM to an unclassified IP." }
                      ].map((item, i) => (
                        <div key={i} className="p-3 bg-muted/20 border border-border/40 rounded-lg space-y-1">
                          <h5 className="text-xs font-bold flex items-center gap-2">
                            <Info className="w-3 h-3 text-primary" /> {item.title}
                          </h5>
                          <p className="text-[11px] text-muted-foreground leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Recommended Actions</h4>
                      {[
                        { title: "Isolate Workstation-04", icon: ShieldAlert, color: "text-destructive" },
                        { title: "Enable MFA for Admin Group", icon: CheckCircle2, color: "text-emerald-500" },
                        { title: "Block IP 45.12.34.21", icon: AlertTriangle, color: "text-amber-500" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-muted/20 border border-border/40 rounded-lg group/item cursor-pointer hover:border-primary/40 transition-colors">
                          <div className="flex items-center gap-3">
                            <item.icon className={item.color + " w-4 h-4"} />
                            <span className="text-xs font-medium">{item.title}</span>
                          </div>
                          <ChevronRight className="w-3 h-3 text-muted-foreground group-hover/item:text-primary" />
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Predictive Risk Score */}
              <div className="flex flex-col gap-6">
                <Card className="glass border-border/40 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Predictive Risk Score</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center py-6 gap-4">
                    <div className="relative w-40 h-40">
                      <svg className="w-full h-full" viewBox="0 0 100 100">
                        <circle 
                          className="text-muted/20 stroke-current" 
                          strokeWidth="8" 
                          cx="50" 
                          cy="50" 
                          r="40" 
                          fill="transparent" 
                        />
                        <motion.circle 
                          className="text-primary stroke-current" 
                          strokeWidth="8" 
                          strokeLinecap="round" 
                          cx="50" 
                          cy="50" 
                          r="40" 
                          fill="transparent" 
                          strokeDasharray="251.2" 
                          initial={{ strokeDashoffset: 251.2 }}
                          animate={{ strokeDashoffset: 251.2 * (1 - 0.42) }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-mono font-bold tracking-tighter">42</span>
                        <span className="text-[10px] font-bold text-muted-foreground uppercase">MODERATE</span>
                      </div>
                    </div>
                    <div className="text-center space-y-1">
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Confidence: 89%</p>
                      <div className="flex gap-4 mt-2">
                        <div className="text-center">
                          <div className="text-xs font-bold text-primary">24H</div>
                          <div className="text-[10px] text-muted-foreground">+5%</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs font-bold text-emerald-500">48H</div>
                          <div className="text-[10px] text-muted-foreground">-2%</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs font-bold text-amber-500">7D</div>
                          <div className="text-[10px] text-muted-foreground">+12%</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass border-border/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center justify-between">
                      Riskiest Entities
                      <TrendingUp className="w-3 h-3 text-primary" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {riskEntities.map((entity, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground w-4">{i + 1}.</span>
                            <span className="font-medium">{entity.name}</span>
                            <Badge variant="outline" className="text-[8px] py-0 px-1 opacity-60 uppercase">{entity.type}</Badge>
                          </div>
                          <span className={cn(
                            "font-mono font-bold",
                            entity.status === "CRITICAL" ? "text-destructive" :
                            entity.status === "HIGH" ? "text-orange-500" :
                            "text-amber-500"
                          )}>{entity.score}</span>
                        </div>
                        <Progress value={entity.score} className="h-1 bg-muted/20" />
                        <p className="text-[9px] text-muted-foreground italic truncate">Risk: {entity.risk}</p>
                      </div>
                    ))}
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button variant="ghost" size="sm" className="w-full text-[10px] uppercase font-bold tracking-widest border border-border/20 group hover:bg-primary/10">
                      View Full Risk Ledger <ChevronRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
