"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Plug, 
  Terminal, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  ShieldCheck, 
  Cloud, 
  Activity, 
  Search, 
  Settings2,
  ExternalLink
} from "lucide-react";
import { motion } from "framer-motion";

const integrations = [
  {
    name: "Splunk Enterprise",
    type: "SIEM",
    status: "CONNECTED",
    volume: "1.2 TB/day",
    lastSync: "2 mins ago",
    icon: Activity,
    color: "text-emerald-500",
    description: "Real-time SPL query ingestion and log aggregation."
  },
  {
    name: "CrowdStrike Falcon",
    type: "EDR",
    status: "CONNECTED",
    volume: "500 GB/day",
    lastSync: "5 mins ago",
    icon: ShieldCheck,
    color: "text-red-500",
    description: "Endpoint visibility and threat detection engine."
  },
  {
    name: "VirusTotal API",
    type: "Threat Intel",
    status: "SYNCING",
    volume: "5k queries/day",
    lastSync: "Just now",
    icon: Search,
    color: "text-blue-500",
    description: "File and URL reputation enrichment service."
  },
  {
    name: "AWS GuardDuty",
    type: "Cloud Security",
    status: "DISCONNECTED",
    volume: "0 B/day",
    lastSync: "Never",
    icon: Cloud,
    color: "text-amber-500",
    description: "Intelligent threat detection for AWS accounts."
  },
  {
    name: "Jira Service Desk",
    type: "Ticketing",
    status: "CONNECTED",
    volume: "12 tickets/day",
    lastSync: "10 mins ago",
    icon: Settings2,
    color: "text-blue-400",
    description: "Incident escalation and workflow management."
  }
];

export default function IntegrationsPage() {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1400px] mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Integrations Hub</h1>
                <p className="text-muted-foreground text-sm mt-1">Connect and manage external security tools and data sources.</p>
              </div>
              <Button size="sm" className="gap-2">
                <Plug className="w-4 h-4" /> Add Integration
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((integration, index) => (
                <motion.div
                  key={integration.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="glass border-border/40 hover:border-primary/50 transition-all duration-300 h-full flex flex-col relative group overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <integration.icon className="w-24 h-24" />
                    </div>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-[10px] font-mono text-muted-foreground uppercase">
                          {integration.type}
                        </Badge>
                        <Badge variant="outline" className={
                          integration.status === "CONNECTED" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/50" :
                          integration.status === "SYNCING" ? "bg-blue-500/10 text-blue-500 border-blue-500/50 animate-pulse" :
                          "bg-destructive/10 text-destructive border-destructive/50"
                        }>
                          {integration.status}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl flex items-center gap-2">
                        <integration.icon className={integration.color + " w-5 h-5"} />
                        {integration.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="text-sm text-muted-foreground mb-4">
                        {integration.description}
                      </p>
                      <div className="space-y-2 text-[11px] font-mono text-muted-foreground">
                        <div className="flex justify-between border-b border-border/20 pb-1">
                          <span>Data Volume:</span>
                          <span className="text-foreground">{integration.volume}</span>
                        </div>
                        <div className="flex justify-between border-b border-border/20 pb-1">
                          <span>Last Sync:</span>
                          <span className="text-foreground">{integration.lastSync}</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0 flex gap-2">
                      <Button variant="ghost" size="sm" className="flex-1 gap-1 text-[10px] uppercase font-bold tracking-widest border border-border/20">
                        <Terminal className="w-3 h-3" /> Terminal
                      </Button>
                      <Button variant="ghost" size="sm" className="flex-1 gap-1 text-[10px] uppercase font-bold tracking-widest border border-border/20">
                        <RefreshCw className="w-3 h-3" /> Test
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 border border-border/20">
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
