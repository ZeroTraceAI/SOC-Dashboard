"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { ThreatMap } from "@/components/dashboard/ThreatMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Globe, 
  Activity, 
  ShieldAlert, 
  Target, 
  Zap, 
  ArrowRight,
  ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";

const attackLog = [
  { id: 1, origin: "Russia", target: "USA", type: "Ransomware", status: "BLOCKED", time: "Just now" },
  { id: 2, origin: "China", target: "Germany", type: "Phishing", status: "MONITORING", time: "2m ago" },
  { id: 3, origin: "North Korea", target: "Japan", type: "DDoS", status: "MITIGATED", time: "5m ago" },
  { id: 4, origin: "Iran", target: "Israel", type: "SQLi", status: "DETECTED", time: "8m ago" },
  { id: 5, origin: "Brazil", target: "France", type: "Malware", status: "BLOCKED", time: "12m ago" },
];

export default function ThreatMapPage() {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
                  <Globe className="w-8 h-8 text-primary" /> Live Threat Map
                </h1>
                <p className="text-muted-foreground text-sm mt-1">Real-time visualization of global attack vectors and active campaigns.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-muted/30 px-3 py-1 rounded-full border border-border/40">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                    Global Sensor Network: ACTIVE
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-muted/30 px-3 py-1 rounded-full border border-border/40">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                    Threat Intelligence: SYNCED
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              {/* Map Section */}
              <div className="xl:col-span-3">
                <ThreatMap />
              </div>

              {/* Side Panels */}
              <div className="flex flex-col gap-6">
                <Card className="glass border-border/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Activity className="w-4 h-4 text-primary" /> Live Attack Log
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {attackLog.map((attack) => (
                      <div key={attack.id} className="flex flex-col gap-1 border-b border-border/20 pb-3 last:border-0 last:pb-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-muted-foreground uppercase">{attack.time}</span>
                          <Badge variant="outline" className={
                            attack.status === "BLOCKED" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/50" :
                            attack.status === "DETECTED" ? "bg-destructive/10 text-destructive border-destructive/50" :
                            "bg-amber-500/10 text-amber-500 border-amber-500/50"
                          }>
                            {attack.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-medium">
                          <span className="text-primary">{attack.origin}</span>
                          <ArrowRight className="w-3 h-3 text-muted-foreground" />
                          <span className="text-foreground">{attack.target}</span>
                        </div>
                        <div className="text-[10px] font-mono text-muted-foreground flex justify-between">
                          <span>TYPE: {attack.type}</span>
                          <span className="text-primary hover:underline cursor-pointer flex items-center gap-1">DETAIL <ChevronRight className="w-3 h-3" /></span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="glass border-border/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Target className="w-4 h-4 text-destructive" /> Top Targeted Sectors
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { sector: "Finance", score: 92, count: 4231 },
                      { sector: "Healthcare", score: 88, count: 3122 },
                      { sector: "Government", score: 85, count: 2845 },
                      { sector: "Technology", score: 72, count: 1954 },
                      { sector: "Energy", score: 68, count: 1245 },
                    ].map((item) => (
                      <div key={item.sector} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span>{item.sector}</span>
                          <span className="text-muted-foreground font-mono">{item.count}</span>
                        </div>
                        <div className="w-full h-1 bg-muted/20 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-primary"
                            initial={{ width: 0 }}
                            animate={{ width: `${item.score}%` }}
                            transition={{ duration: 1 }}
                          />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="glass border-border/40 bg-primary/5">
                  <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                    <Zap className="w-8 h-8 text-primary animate-pulse" />
                    <h3 className="text-sm font-bold uppercase tracking-tighter">AI Prediction Engine</h3>
                    <p className="text-[10px] text-muted-foreground leading-relaxed">
                      Probability of major campaign against your infrastructure in the next 24 hours:
                    </p>
                    <div className="text-4xl font-mono font-bold text-primary">12.4%</div>
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/50">
                      LOW RISK
                    </Badge>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
