"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ClipboardList, 
  FileText, 
  Download, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Calendar, 
  Filter, 
  Search, 
  MoreVertical,
  ChevronRight,
  Gauge,
  Info,
  TrendingUp
} from "lucide-react";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const frameworks = [
  { name: "NIST CSF v2.0", score: 82, status: "COMPLIANT", controls: "94/112", lastAudit: "2024-03-01" },
  { name: "ISO 27001:2022", score: 75, status: "ACTION REQUIRED", controls: "82/104", lastAudit: "2024-02-15" },
  { name: "SOC 2 Type II", score: 91, status: "COMPLIANT", controls: "128/140", lastAudit: "2024-03-10" },
  { name: "GDPR (Articles 32-34)", score: 68, status: "NON-COMPLIANT", controls: "45/66", lastAudit: "2024-03-12" },
  { name: "PCI-DSS v4.0", score: 85, status: "COMPLIANT", controls: "210/240", lastAudit: "2024-01-20" },
];

const reports = [
  { id: "REP-001", name: "Weekly SOC Performance Summary", date: "2024-03-16", type: "EXECUTIVE", status: "GENERATED" },
  { id: "REP-002", name: "Quarterly Threat Landscape Analysis", date: "2024-03-15", type: "TECHNICAL", status: "PENDING" },
  { id: "REP-003", name: "Incident Audit: INC-2024-001", date: "2024-03-14", type: "FORENSIC", status: "GENERATED" },
  { id: "REP-004", name: "Compliance Gap Analysis (GDPR)", date: "2024-03-10", type: "AUDIT", status: "GENERATED" },
];

export default function CompliancePage() {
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
                  <ClipboardList className="w-8 h-8 text-primary" /> Compliance & Reports
                </h1>
                <p className="text-muted-foreground text-sm mt-1">Regulatory framework mapping, audit logs, and automated reporting.</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="gap-2 border-border/40">
                  <Calendar className="w-4 h-4" /> Schedule Audit
                </Button>
                <Button size="sm" className="gap-2">
                  <FileText className="w-4 h-4" /> Generate Report
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Framework Dashboard */}
              <div className="xl:col-span-2 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {frameworks.map((fw, i) => (
                    <motion.div
                      key={fw.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Card className="glass border-border/40 group hover:border-primary/40 transition-all cursor-pointer">
                        <CardContent className="p-4 flex flex-col gap-3">
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold tracking-tight">{fw.name}</h3>
                            <Badge variant="outline" className={
                              fw.status === "COMPLIANT" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/50" :
                              fw.status === "NON-COMPLIANT" ? "bg-destructive/10 text-destructive border-destructive/50 animate-pulse" :
                              "bg-amber-500/10 text-amber-500 border-amber-500/50"
                            }>
                              {fw.status}
                            </Badge>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[10px] uppercase font-bold text-muted-foreground">
                              <span>Compliance Score</span>
                              <span className="text-foreground">{fw.score}%</span>
                            </div>
                            <Progress value={fw.score} className="h-1 bg-muted/20" />
                          </div>
                          <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground pt-1 border-t border-border/10">
                            <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-primary" /> {fw.controls} Controls</span>
                            <span>Audit: {fw.lastAudit}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <Card className="glass border-border/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center justify-between">
                      Control Gap Analysis
                      <Filter className="w-3 h-3 text-primary" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-border/20">
                      {[
                        { id: "AC-1.1", desc: "Multi-Factor Authentication on External Access Points", severity: "HIGH", status: "FAILED", framework: "NIST CSF" },
                        { id: "PR.IP-1", desc: "Establish Baseline Configuration for Systems", severity: "MEDIUM", status: "PARTIAL", framework: "ISO 27001" },
                        { id: "DE.CM-1", desc: "Malicious Code Detection System Implementation", severity: "CRITICAL", status: "FAILED", framework: "GDPR" },
                        { id: "RS.AN-1", desc: "Analysis of Security Incidents is Conducted", severity: "LOW", status: "PASSED", framework: "SOC 2" },
                      ].map((item, i) => (
                        <div key={i} className="p-4 flex items-center gap-4 hover:bg-muted/10 transition-colors">
                          <div className={cn(
                            "w-1.5 h-1.5 rounded-full shrink-0",
                            item.status === "FAILED" ? "bg-destructive shadow-[0_0_5px_rgba(239,68,68,0.5)]" :
                            item.status === "PARTIAL" ? "bg-amber-500" :
                            "bg-emerald-500"
                          )} />
                          <div className="w-20 shrink-0 font-mono text-[10px] font-bold text-primary">{item.id}</div>
                          <div className="flex-1">
                            <div className="text-xs font-medium leading-tight">{item.desc}</div>
                            <div className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest">{item.framework}</div>
                          </div>
                          <Badge variant="outline" className={cn(
                            "text-[8px] font-bold py-0 px-1",
                            item.severity === "CRITICAL" ? "bg-destructive/10 text-destructive border-destructive/50" :
                            item.severity === "HIGH" ? "bg-orange-500/10 text-orange-500 border-orange-500/50" :
                            "bg-primary/10 text-primary border-primary/50"
                          )}>
                            {item.severity}
                          </Badge>
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/10">
                            <Info className="w-4 h-4 text-muted-foreground" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="justify-center border-t border-border/20 py-2">
                    <Button variant="ghost" size="sm" className="text-[10px] uppercase font-bold tracking-widest text-primary">View Full Gap Matrix</Button>
                  </CardFooter>
                </Card>
              </div>

              {/* Reports Panel */}
              <div className="space-y-6">
                <Card className="glass border-border/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Download className="w-4 h-4 text-primary" /> Generated Reports
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {reports.map((rep, i) => (
                      <div key={rep.id} className="p-3 bg-muted/20 border border-border/40 rounded-lg group hover:border-primary/40 transition-all cursor-pointer">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline" className="text-[8px] uppercase tracking-widest text-muted-foreground">
                            {rep.type}
                          </Badge>
                          <span className="text-[10px] font-mono text-muted-foreground">{rep.date}</span>
                        </div>
                        <h4 className="text-xs font-bold group-hover:text-primary transition-colors line-clamp-1">{rep.name}</h4>
                        <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/10">
                          <Badge variant="outline" className={cn(
                            "text-[9px] py-0",
                            rep.status === "GENERATED" ? "text-emerald-500 border-emerald-500/40" : "text-amber-500 border-amber-500/40 animate-pulse"
                          )}>
                            {rep.status}
                          </Badge>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-primary/20 hover:text-primary">
                              <Download className="w-3.5 h-3.5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7">
                              <MoreVertical className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button variant="ghost" size="sm" className="w-full text-[10px] uppercase font-bold tracking-widest border border-border/20 hover:bg-primary/10">
                      View Report Archive <ChevronRight className="w-3 h-3 ml-1" />
                    </Button>
                  </CardFooter>
                </Card>

                <Card className="glass border-border/40 bg-gradient-to-br from-primary/10 to-transparent">
                  <CardContent className="p-4 flex flex-col items-center text-center gap-4">
                    <Gauge className="w-10 h-10 text-primary" />
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold uppercase tracking-widest">Aggregate Health</h3>
                      <p className="text-[10px] text-muted-foreground leading-relaxed">
                        Combined security posture score across all frameworks and active controls.
                      </p>
                    </div>
                    <div className="text-5xl font-mono font-bold text-primary tracking-tighter">84.2</div>
                    <div className="flex items-center gap-2 text-emerald-500 text-[10px] font-bold">
                      <TrendingUp className="w-3 h-3" /> +2.4% THIS MONTH
                    </div>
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

