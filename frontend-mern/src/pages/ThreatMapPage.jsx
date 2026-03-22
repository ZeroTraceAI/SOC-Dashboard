import { useState, useEffect } from "react";
import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { ThreatMap } from "../components/dashboard/ThreatMap";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { ArrowRight, ChevronRight, Zap, Activity, Shield, AlertTriangle } from "lucide-react";

const ATTACK_TYPES = ["DDoS", "Malware", "Phishing", "SQLi", "Ransomware", "Port Scan"];
const SEVERITIES = ["Low", "Medium", "High", "Critical"];

const COUNTRIES = ["Russia", "China", "North Korea", "Iran", "Brazil", "Germany", "USA", "India", "Ukraine"];
const TARGETS = ["New York", "London", "Tokyo", "Frankfurt", "Sydney", "Singapore", "Toronto", "Mumbai"];

function generateLogEntry() {
  return {
    id: Date.now() + Math.random(),
    origin: COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)],
    target: TARGETS[Math.floor(Math.random() * TARGETS.length)],
    type: ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)],
    severity: SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)],
    status: Math.random() > 0.3 ? "BLOCKED" : Math.random() > 0.5 ? "MITIGATED" : "DETECTED",
    time: "Just now",
  };
}

export default function ThreatMapPage() {
  const [attackLog, setAttackLog] = useState([
    { id: 1, origin: "Russia", target: "USA", type: "Ransomware", severity: "Critical", status: "BLOCKED", time: "2m ago" },
    { id: 2, origin: "China", target: "Germany", type: "Phishing", severity: "High", status: "MONITORING", time: "4m ago" },
    { id: 3, origin: "North Korea", target: "Japan", type: "DDoS", severity: "Medium", status: "MITIGATED", time: "7m ago" },
    { id: 4, origin: "Iran", target: "Israel", type: "SQLi", severity: "High", status: "DETECTED", time: "10m ago" },
    { id: 5, origin: "Brazil", target: "France", type: "Malware", severity: "Low", status: "BLOCKED", time: "15m ago" },
  ]);
  
  const [liveStats, setLiveStats] = useState({
    totalBlocked: 12847,
    activeAttacks: 23,
    criticalThreats: 3,
    topAttacker: "Russia",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const newEntry = generateLogEntry();
      
      setAttackLog(prev => {
        const updated = [newEntry, ...prev.slice(0, 9)].map((entry, idx) => ({
          ...entry,
          time: idx === 0 ? "Just now" : `${(idx + 1) * 2 + Math.floor(Math.random() * 3)}m ago`,
        }));
        return updated;
      });
      
      setLiveStats(prev => ({
        ...prev,
        totalBlocked: prev.totalBlocked + Math.floor(Math.random() * 5),
        activeAttacks: Math.max(0, prev.activeAttacks + (Math.random() > 0.5 ? 1 : -1)),
        criticalThreats: Math.max(0, Math.min(10, prev.criticalThreats + (Math.random() > 0.7 ? 1 : -1))),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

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
                  <Activity className="w-8 h-8 text-primary" /> Live Threat Map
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
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              <div className="xl:col-span-3">
                <ThreatMap />
              </div>

              <div className="flex flex-col gap-6">
                <Card className="glass border-border/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Shield className="w-4 h-4 text-emerald-500" /> Defense Stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-muted-foreground">Total Blocked</span>
                      <span className="text-sm font-mono font-bold text-emerald-500">{liveStats.totalBlocked.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-muted-foreground">Active Attacks</span>
                      <span className="text-sm font-mono font-bold text-amber-500">{liveStats.activeAttacks}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-muted-foreground">Critical Threats</span>
                      <span className="text-sm font-mono font-bold text-destructive">{liveStats.criticalThreats}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-muted-foreground">Top Attacker</span>
                      <span className="text-sm font-mono font-bold text-primary">{liveStats.topAttacker}</span>
                    </div>
                  </CardContent>
                </Card>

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
                            attack.severity === "Critical" ? "bg-red-500/10 text-red-500 border-red-500/50" :
                            attack.severity === "High" ? "bg-orange-500/10 text-orange-500 border-orange-500/50" :
                            attack.severity === "Medium" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/50" :
                            "bg-blue-500/10 text-blue-500 border-blue-500/50"
                          }>
                            {attack.severity}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-medium">
                          <span className="text-primary">{attack.origin}</span>
                          <ArrowRight className="w-3 h-3 text-muted-foreground" />
                          <span className="text-foreground">{attack.target}</span>
                        </div>
                        <div className="text-[10px] font-mono text-muted-foreground flex justify-between">
                          <span>{attack.type}</span>
                          <span className="text-emerald-500 flex items-center gap-1">
                            <Shield className="w-3 h-3" /> {attack.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="glass border-border/40">
                  <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                    <Zap className="w-8 h-8 text-primary animate-pulse" />
                    <h3 className="text-sm font-bold uppercase tracking-tighter">AI Prediction Engine</h3>
                    <p className="text-[10px] text-muted-foreground leading-relaxed">
                      Probability of major campaign against your infrastructure in the next 24 hours:
                    </p>
                    <div className="text-4xl font-mono font-bold text-primary">
                      {Math.max(5, liveStats.criticalThreats * 4.2).toFixed(1)}%
                    </div>
                    <Badge variant="outline" className={
                      liveStats.criticalThreats > 5 ? "bg-destructive/10 text-destructive border-destructive/50" :
                      liveStats.criticalThreats > 2 ? "bg-amber-500/10 text-amber-500 border-amber-500/50" :
                      "bg-emerald-500/10 text-emerald-500 border-emerald-500/50"
                    }>
                      {liveStats.criticalThreats > 5 ? "HIGH RISK" : liveStats.criticalThreats > 2 ? "MODERATE" : "LOW RISK"}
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
