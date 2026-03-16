"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ShieldAlert, 
  FolderOpen, 
  Clock, 
  User, 
  MoreVertical, 
  ChevronRight,
  Plus,
  Kanban,
  List,
  AlertTriangle
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

const incidents = [
  {
    id: "INC-2024-001",
    title: "Suspicious Data Exfiltration to Unknown IP",
    severity: "CRITICAL",
    status: "INVESTIGATING",
    assigned: "Analyst Alpha",
    time: "2h ago",
    sla: "00:45:00",
    slaStatus: "warning"
  },
  {
    id: "INC-2024-002",
    title: "Multiple Failed Login Attempts (Brute Force)",
    severity: "HIGH",
    status: "NEW",
    assigned: "Unassigned",
    time: "1h ago",
    sla: "02:15:00",
    slaStatus: "normal"
  },
  {
    id: "INC-2024-003",
    title: "Potential Malware Beaconing from Workstation-7",
    severity: "CRITICAL",
    status: "CONTAINED",
    assigned: "Analyst Beta",
    time: "4h ago",
    sla: "00:00:00",
    slaStatus: "breached"
  },
  {
    id: "INC-2024-004",
    title: "Unusual Port Scanning from Internal Asset",
    severity: "MEDIUM",
    status: "INVESTIGATING",
    assigned: "Analyst Gamma",
    time: "30m ago",
    sla: "03:45:00",
    slaStatus: "normal"
  },
  {
    id: "INC-2024-005",
    title: "External Phishing Campaign Targeting C-Suite",
    severity: "HIGH",
    status: "NEW",
    assigned: "Unassigned",
    time: "15m ago",
    sla: "01:30:00",
    slaStatus: "normal"
  }
];

const statusColors: Record<string, string> = {
  NEW: "bg-blue-500/10 text-blue-500 border-blue-500/50",
  INVESTIGATING: "bg-amber-500/10 text-amber-500 border-amber-500/50",
  CONTAINED: "bg-emerald-500/10 text-emerald-500 border-emerald-500/50",
  ERADICATED: "bg-purple-500/10 text-purple-500 border-purple-500/50",
  CLOSED: "bg-muted text-muted-foreground border-border/40",
};

const severityColors: Record<string, string> = {
  CRITICAL: "bg-destructive/10 text-destructive border-destructive/50",
  HIGH: "bg-orange-500/10 text-orange-500 border-orange-500/50",
  MEDIUM: "bg-amber-500/10 text-amber-500 border-amber-500/50",
  LOW: "bg-primary/10 text-primary border-primary/50",
};

export default function IncidentsPage() {
  const [view, setView] = useState<"list" | "kanban">("list");

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1400px] mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Incident Management</h1>
                <p className="text-muted-foreground text-sm mt-1">Track and resolve security incidents with full audit trail.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-muted/30 p-1 rounded-lg border border-border/40">
                  <Button 
                    variant={view === "list" ? "secondary" : "ghost"} 
                    size="sm" 
                    onClick={() => setView("list")}
                    className="h-8 gap-2"
                  >
                    <List className="w-4 h-4" /> List
                  </Button>
                  <Button 
                    variant={view === "kanban" ? "secondary" : "ghost"} 
                    size="sm" 
                    onClick={() => setView("kanban")}
                    className="h-8 gap-2"
                  >
                    <Kanban className="w-4 h-4" /> Kanban
                  </Button>
                </div>
                <Button size="sm" className="gap-2">
                  <Plus className="w-4 h-4" /> New Incident
                </Button>
              </div>
            </div>

            {view === "list" ? (
              <div className="space-y-4">
                {incidents.map((incident, index) => (
                  <motion.div
                    key={incident.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card className="glass border-border/40 hover:border-primary/50 transition-all duration-300 group overflow-hidden">
                      <div className="flex items-center p-4 gap-6">
                        <div className={cn(
                          "w-1 h-12 rounded-full",
                          incident.severity === "CRITICAL" ? "bg-destructive" :
                          incident.severity === "HIGH" ? "bg-orange-500" :
                          "bg-amber-500"
                        )} />
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-[10px] font-mono text-muted-foreground">{incident.id}</span>
                            <Badge variant="outline" className={cn("text-[9px] font-bold uppercase", severityColors[incident.severity])}>
                              {incident.severity}
                            </Badge>
                            <Badge variant="outline" className={cn("text-[9px] font-bold uppercase", statusColors[incident.status])}>
                              {incident.status}
                            </Badge>
                          </div>
                          <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{incident.title}</h3>
                        </div>

                        <div className="flex items-center gap-8 px-6 border-l border-border/20">
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] uppercase font-bold text-muted-foreground">Assigned</span>
                            <div className="flex items-center gap-2">
                              <User className="w-3 h-3 text-primary" />
                              <span className="text-xs font-medium">{incident.assigned}</span>
                            </div>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] uppercase font-bold text-muted-foreground">SLA Timer</span>
                            <div className={cn(
                              "flex items-center gap-2 font-mono text-xs font-bold",
                              incident.slaStatus === "breached" ? "text-destructive" :
                              incident.slaStatus === "warning" ? "text-amber-500" :
                              "text-emerald-500"
                            )}>
                              <Clock className="w-3 h-3" />
                              {incident.sla}
                            </div>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] uppercase font-bold text-muted-foreground">Created</span>
                            <span className="text-xs text-muted-foreground">{incident.time}</span>
                          </div>
                        </div>

                        <Button variant="ghost" size="icon" className="h-10 w-10 border border-border/20 group-hover:bg-primary/10 group-hover:text-primary">
                          <ChevronRight className="w-5 h-5" />
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 h-[calc(100vh-280px)] overflow-x-auto pb-4">
                {["NEW", "INVESTIGATING", "CONTAINED", "ERADICATED", "CLOSED"].map((col) => (
                  <div key={col} className="flex flex-col gap-4 min-w-[280px]">
                    <div className="flex items-center justify-between bg-muted/30 p-3 rounded-lg border border-border/40 sticky top-0 z-10">
                      <h3 className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                        <span className={cn("w-2 h-2 rounded-full", statusColors[col].split(" ")[0])} />
                        {col}
                      </h3>
                      <Badge variant="secondary" className="text-[10px]">
                        {incidents.filter(i => i.status === col).length}
                      </Badge>
                    </div>
                    <ScrollArea className="flex-1">
                      <div className="flex flex-col gap-3">
                        {incidents.filter(i => i.status === col).map((incident) => (
                          <Card key={incident.id} className="glass border-border/40 hover:border-primary/50 transition-all cursor-pointer p-3 group">
                            <div className="flex justify-between items-start mb-2">
                              <Badge variant="outline" className={cn("text-[8px] px-1", severityColors[incident.severity])}>
                                {incident.severity}
                              </Badge>
                              <span className="text-[9px] font-mono text-muted-foreground">{incident.id}</span>
                            </div>
                            <h4 className="text-xs font-bold mb-3 line-clamp-2 group-hover:text-primary">{incident.title}</h4>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <User className="w-3 h-3 text-muted-foreground" />
                                <span className="text-[10px] text-muted-foreground truncate max-w-[80px]">{incident.assigned}</span>
                              </div>
                              <div className={cn(
                                "text-[10px] font-mono font-bold",
                                incident.slaStatus === "breached" ? "text-destructive" : "text-emerald-500"
                              )}>
                                {incident.sla}
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
