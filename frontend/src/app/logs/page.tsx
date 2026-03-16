"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { 
  Terminal, 
  Search, 
  Filter, 
  Download, 
  Play, 
  Square, 
  Trash2,
  Activity,
  Cpu,
  Server
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const mockLogs = [
  { id: 1, timestamp: "2024-03-16 18:45:12.432", source: "AuthService", severity: "INFO", message: "User login successful: analyst.01@cvs.security from 192.168.1.45" },
  { id: 2, timestamp: "2024-03-16 18:45:14.120", source: "NetworkFirewall", severity: "WARN", message: "Blocked inbound connection attempt from 45.12.34.21 (Russia) to Port 22" },
  { id: 3, timestamp: "2024-03-16 18:45:15.567", source: "EndpointAgent-07", severity: "ERROR", message: "Suspicious process execution detected: C:\\Windows\\Temp\\powershell_sc.exe" },
  { id: 4, timestamp: "2024-03-16 18:45:16.890", source: "DatabaseEngine", severity: "INFO", message: "Query performance optimization completed on index: alerts_idx" },
  { id: 5, timestamp: "2024-03-16 18:45:18.234", source: "SIEMEngine", severity: "CRITICAL", message: "Correlation rule match: Potential Lateral Movement detected in Sector 7" },
  { id: 6, timestamp: "2024-03-16 18:45:19.456", source: "CloudWatch", severity: "INFO", message: "Scaling event triggered: Added 2 instances to Cluster: US-EAST-1" },
  { id: 7, timestamp: "2024-03-16 18:45:20.789", source: "EmailGateway", severity: "WARN", message: "Detected high-volume outbound email traffic from User: admin_temp" },
];

export default function LogsPage() {
  const [logs, setLogs] = useState(mockLogs);
  const [isStreaming, setIsStreaming] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isStreaming) return;

    const interval = setInterval(() => {
      const newLog = {
        id: Date.now(),
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 23),
        source: ["AuthService", "NetworkFirewall", "EndpointAgent", "SIEMEngine", "Database"][Math.floor(Math.random() * 5)],
        severity: ["INFO", "WARN", "ERROR", "CRITICAL"][Math.floor(Math.random() * 4)],
        message: "Simulated log event payload showing real-time ingestion and parsing performance."
      };
      setLogs(prev => [...prev.slice(-49), newLog]);
    }, 2000);

    return () => clearInterval(interval);
  }, [isStreaming]);

  const severityColors: Record<string, string> = {
    INFO: "text-emerald-500",
    WARN: "text-amber-500",
    ERROR: "text-destructive",
    CRITICAL: "text-destructive font-bold animate-pulse",
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6 h-full flex flex-col">
            <div className="flex items-center justify-between shrink-0">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
                  <Terminal className="w-8 h-8 text-primary" /> Log Explorer
                </h1>
                <p className="text-muted-foreground text-sm mt-1">Real-time log ingestion, parsing, and forensic analysis terminal.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-muted/30 px-3 py-1.5 rounded-lg border border-border/40">
                  <Activity className="w-4 h-4 text-primary" />
                  <span className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                    Ingestion: 1,245 EPS
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-muted/30 px-3 py-1.5 rounded-lg border border-border/40">
                  <Cpu className="w-4 h-4 text-primary" />
                  <span className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                    Parser CPU: 12%
                  </span>
                </div>
              </div>
            </div>

            <div className="flex-1 flex flex-col glass border border-border/40 rounded-xl overflow-hidden min-h-0 shadow-2xl">
              {/* Toolbar */}
              <div className="flex items-center justify-between p-3 border-b border-border/40 bg-background/60 backdrop-blur-md z-10">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Button 
                      variant={isStreaming ? "secondary" : "ghost"} 
                      size="sm" 
                      className="h-8 gap-2"
                      onClick={() => setIsStreaming(!isStreaming)}
                    >
                      {isStreaming ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
                      {isStreaming ? "Stop Stream" : "Start Stream"}
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 gap-2">
                      <Trash2 className="w-3 h-3" /> Clear
                    </Button>
                  </div>
                  <div className="h-4 w-[1px] bg-border/40" />
                  <div className="relative">
                    <Search className="w-3 h-3 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input 
                      type="text" 
                      placeholder="Filter logs (regex supported)..." 
                      className="bg-background/40 border border-border/20 rounded-md pl-8 pr-4 py-1 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-primary w-[400px]"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="h-8 gap-2 text-[10px] uppercase font-bold tracking-widest border-border/20">
                    <Filter className="w-3 h-3" /> Filters
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 gap-2 text-[10px] uppercase font-bold tracking-widest border-border/20">
                    <Download className="w-3 h-3" /> Export
                  </Button>
                </div>
              </div>

              {/* Log Viewport */}
              <div className="flex-1 bg-black/40 font-mono text-xs overflow-hidden flex flex-col">
                <div className="flex items-center gap-4 px-4 py-2 border-b border-border/10 bg-muted/10 text-[10px] uppercase font-bold text-muted-foreground tracking-widest shrink-0">
                  <span className="w-48">Timestamp</span>
                  <span className="w-32">Source</span>
                  <span className="w-20">Severity</span>
                  <span>Payload</span>
                </div>
                <ScrollArea className="flex-1">
                  <div className="p-4 space-y-1">
                    <AnimatePresence initial={false}>
                      {logs.map((log) => (
                        <motion.div
                          key={log.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex gap-4 group hover:bg-white/5 py-0.5 px-2 rounded cursor-pointer transition-colors border-l-2 border-transparent hover:border-primary/50"
                        >
                          <span className="text-muted-foreground w-48 shrink-0">{log.timestamp}</span>
                          <span className="text-primary w-32 shrink-0 flex items-center gap-1">
                            <Server className="w-3 h-3 opacity-50" /> {log.source}
                          </span>
                          <span className={cn("w-20 shrink-0 font-bold", severityColors[log.severity])}>
                            [{log.severity}]
                          </span>
                          <span className="text-foreground/80 break-all">{log.message}</span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    <div ref={scrollRef} />
                  </div>
                </ScrollArea>
              </div>

              {/* Status Bar */}
              <div className="flex items-center justify-between p-2 px-4 border-t border-border/40 bg-background/60 text-[10px] font-mono text-muted-foreground shrink-0 uppercase tracking-widest">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]" /> Connected</span>
                  <span>Buffer: 1,024 / 5,000</span>
                  <span>Filters: 0 Active</span>
                </div>
                <div className="flex items-center gap-4">
                  <span>UTC: {new Date().toISOString().substring(11, 19)}</span>
                  <span>Encoding: UTF-8</span>
                  <span className="text-primary hover:underline cursor-pointer">Live Help ?</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
