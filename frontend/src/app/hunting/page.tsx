"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  Target, 
  Terminal, 
  History, 
  Save, 
  Play, 
  Filter, 
  ChevronRight, 
  ShieldAlert, 
  Activity, 
  Database,
  ArrowRight,
  Info
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

const savedHunts = [
  { id: "HNT-001", name: "Lateral Movement (SMB/WMI)", status: "COMPLETED", matches: 42, lastRun: "2h ago" },
  { id: "HNT-002", name: "DGA Domain Detection (DNS)", status: "RUNNING", matches: 12, lastRun: "Just now" },
  { id: "HNT-003", name: "Unsigned Binary Execution", status: "SCHEDULED", matches: 0, lastRun: "1d ago" },
  { id: "HNT-004", name: "Shadow Copy Deletion Attempt", status: "COMPLETED", matches: 5, lastRun: "4h ago" },
];

const dataSources = [
  { name: "Sysmon Logs", count: "12M", status: "ACTIVE" },
  { name: "Network Flow", count: "450M", status: "ACTIVE" },
  { name: "Active Directory", count: "1M", status: "SYNCING" },
  { name: "CloudTrail", count: "8M", status: "ACTIVE" },
];

export default function HuntingPage() {
  const [query, setQuery] = useState(`// T1021.002 - Remote Services: SMB/Windows Admin Shares
SecurityEvent
| where EventID == 5140
| where ShareName == "\\\\*\\ADMIN$"
| summarize count() by SourceAddress, DestinationAddress, ShareName
| order by count_ desc`);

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
                  <Search className="w-8 h-8 text-primary" /> Threat Hunting
                </h1>
                <p className="text-muted-foreground text-sm mt-1">Hypothesis-driven search and advanced detection engineering.</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="gap-2 border-border/40">
                  <History className="w-4 h-4" /> History
                </Button>
                <Button size="sm" className="gap-2">
                  <Save className="w-4 h-4" /> Save Hunt
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              {/* Hunt Builder */}
              <div className="xl:col-span-3 flex flex-col gap-6">
                <Card className="glass border-border/40 overflow-hidden flex flex-col min-h-[500px]">
                  <CardHeader className="flex flex-row items-center justify-between pb-2 bg-muted/10">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-[10px] font-mono text-primary">KQL EDITOR</Badge>
                        <Badge variant="outline" className="text-[10px] font-mono text-muted-foreground uppercase">Tactic: LATERAL MOVEMENT</Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="h-7 text-[10px] uppercase font-bold tracking-widest">Format</Button>
                      <Button size="sm" className="h-7 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 text-[10px] uppercase font-bold tracking-widest">
                        <Play className="w-3 h-3 fill-current" /> Execute Hunt
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 p-0 relative">
                    <textarea 
                      className="w-full h-full bg-black/40 p-6 font-mono text-sm focus:outline-none resize-none text-emerald-500/90 leading-relaxed scrollbar-hide"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      spellCheck={false}
                    />
                    <div className="absolute bottom-4 right-4 flex items-center gap-3 text-[10px] font-mono text-muted-foreground uppercase tracking-widest bg-background/60 backdrop-blur-sm px-3 py-1.5 rounded border border-border/20">
                      <span>Query Time: 124ms</span>
                      <span className="w-[1px] h-3 bg-border/40" />
                      <span>Scan: 1.2 TB</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass border-border/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center justify-between">
                      Hunt Results (42 Matches Found)
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="h-7 text-[10px] uppercase font-bold tracking-widest text-primary border border-primary/20">Promote to Incident</Button>
                        <Button variant="ghost" size="sm" className="h-7 text-[10px] uppercase font-bold tracking-widest border border-border/20">Export CSV</Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-[11px] font-mono">
                        <thead className="bg-muted/30 border-b border-border/20 text-muted-foreground uppercase tracking-widest">
                          <tr>
                            <th className="p-3 font-bold">Source IP</th>
                            <th className="p-3 font-bold">Target IP</th>
                            <th className="p-3 font-bold">Share Name</th>
                            <th className="p-3 font-bold">Account</th>
                            <th className="p-3 font-bold">Count</th>
                            <th className="p-3 font-bold text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/10">
                          {[
                            { src: "10.0.4.12", dst: "10.0.4.20", share: "ADMIN$", user: "svc_admin", count: 12 },
                            { src: "10.0.4.12", dst: "10.0.4.25", share: "ADMIN$", user: "svc_admin", count: 8 },
                            { src: "192.168.1.15", dst: "10.0.1.2", share: "C$", user: "domain_admin", count: 5 },
                            { src: "172.16.0.45", dst: "172.16.0.2", share: "IPC$", user: "backup_exec", count: 2 },
                          ].map((row, i) => (
                            <tr key={i} className="hover:bg-muted/10 transition-colors group">
                              <td className="p-3 text-foreground">{row.src}</td>
                              <td className="p-3 text-foreground">{row.dst}</td>
                              <td className="p-3 text-primary">{row.share}</td>
                              <td className="p-3 text-muted-foreground">{row.user}</td>
                              <td className="p-3 text-foreground font-bold">{row.count}</td>
                              <td className="p-3 text-right">
                                <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <ChevronRight className="w-4 h-4" />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Hunt Library & Data Sources */}
              <div className="space-y-6">
                <Card className="glass border-border/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Save className="w-4 h-4 text-primary" /> Saved Hunts Library
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {savedHunts.map((hunt) => (
                      <div key={hunt.id} className="p-3 bg-muted/20 border border-border/40 rounded-lg hover:border-primary/40 transition-all cursor-pointer group">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[9px] font-mono text-muted-foreground">{hunt.id}</span>
                          <Badge variant="outline" className={cn(
                            "text-[8px] py-0",
                            hunt.status === "RUNNING" ? "bg-primary/10 text-primary border-primary/50 animate-pulse" : 
                            hunt.status === "COMPLETED" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/40" :
                            "bg-muted text-muted-foreground border-border/40"
                          )}>
                            {hunt.status}
                          </Badge>
                        </div>
                        <h4 className="text-xs font-bold group-hover:text-primary transition-colors line-clamp-1">{hunt.name}</h4>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/10">
                          <span className="text-[10px] text-muted-foreground font-mono">{hunt.matches} Matches</span>
                          <span className="text-[10px] text-muted-foreground font-mono">{hunt.lastRun}</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button variant="ghost" size="sm" className="w-full text-[10px] uppercase font-bold tracking-widest border border-border/20">Browse All Templates</Button>
                  </CardFooter>
                </Card>

                <Card className="glass border-border/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Database className="w-4 h-4 text-primary" /> Active Data Sources
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {dataSources.map((ds) => (
                      <div key={ds.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-medium">{ds.name}</span>
                          <Badge variant="outline" className={cn(
                            "text-[8px] py-0 px-1 uppercase",
                            ds.status === "ACTIVE" ? "text-emerald-500 border-emerald-500/40" : "text-amber-500 border-amber-500/40 animate-pulse"
                          )}>{ds.status}</Badge>
                        </div>
                        <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                          <span>Events Tracked</span>
                          <span>{ds.count}</span>
                        </div>
                        <Progress value={85} className="h-1 bg-muted/20" />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="glass border-border/40 bg-primary/5">
                  <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                    <Target className="w-8 h-8 text-primary animate-pulse" />
                    <h3 className="text-sm font-bold uppercase tracking-tighter">Hypothesis Builder</h3>
                    <p className="text-[10px] text-muted-foreground leading-relaxed">
                      Need help starting a hunt? Let AI suggest a hypothesis based on current trends.
                    </p>
                    <Button variant="outline" size="sm" className="w-full text-[10px] uppercase font-bold tracking-widest border-primary/40 text-primary hover:bg-primary/10">Suggest Hypothesis</Button>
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
