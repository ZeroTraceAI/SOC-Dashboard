"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  BookOpen, 
  Search, 
  Filter, 
  Clock, 
  ShieldAlert, 
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";

const playbooks = [
  {
    id: "PB-1001",
    name: "Ransomware Response",
    category: "Malware",
    severity: "CRITICAL",
    resolution: "45 min",
    source: "NIST",
    lastUpdated: "2024-03-10",
    description: "Standard operating procedure for detecting, containing, and eradicating ransomware infections across enterprise endpoints."
  },
  {
    id: "PB-1002",
    name: "Phishing Triage",
    category: "Social Engineering",
    severity: "HIGH",
    resolution: "15 min",
    source: "CISA",
    lastUpdated: "2024-03-12",
    description: "Automated analysis and response for reported suspicious emails and spear-phishing attempts."
  },
  {
    id: "PB-1003",
    name: "DDoS Mitigation",
    category: "Network",
    severity: "CRITICAL",
    resolution: "20 min",
    source: "Custom",
    lastUpdated: "2024-03-08",
    description: "Traffic scrubbing and rate-limiting procedures for volumetric and protocol-based DDoS attacks."
  },
  {
    id: "PB-1004",
    name: "SQL Injection Cleanup",
    category: "Web App",
    severity: "HIGH",
    resolution: "30 min",
    source: "OWASP",
    lastUpdated: "2024-03-15",
    description: "Remediation steps for SQLi vulnerabilities and forensic analysis of compromised database records."
  },
  {
    id: "PB-1005",
    name: "Brute Force Lockout",
    category: "Identity",
    severity: "MEDIUM",
    resolution: "10 min",
    source: "MITRE",
    lastUpdated: "2024-03-14",
    description: "Automated account lockout and MFA challenge triggering for credential stuffing detections."
  }
];

const severityColors: Record<string, string> = {
  CRITICAL: "bg-destructive/10 text-destructive border-destructive/50",
  HIGH: "bg-orange-500/10 text-orange-500 border-orange-500/50",
  MEDIUM: "bg-amber-500/10 text-amber-500 border-amber-500/50",
  LOW: "bg-primary/10 text-primary border-primary/50",
};

export default function PlaybooksPage() {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1400px] mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Playbook Engine</h1>
                <p className="text-muted-foreground text-sm mt-1">First-responder knowledge base and automated response guides.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input 
                    type="text" 
                    placeholder="Search playbooks..." 
                    className="bg-muted/30 border border-border/40 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary w-[300px]"
                  />
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <Filter className="w-4 h-4" /> Filter
                </Button>
                <Button size="sm" className="gap-2">
                  <BookOpen className="w-4 h-4" /> Create Playbook
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {playbooks.map((pb, index) => (
                <motion.div
                  key={pb.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="glass border-border/40 hover:border-primary/50 transition-all duration-300 group h-full flex flex-col">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-[10px] font-mono text-muted-foreground">
                          {pb.id}
                        </Badge>
                        <Badge variant="outline" className={severityColors[pb.severity]}>
                          {pb.severity}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {pb.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                        {pb.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary" className="text-[10px]">
                          {pb.category}
                        </Badge>
                        <Badge variant="secondary" className="text-[10px] bg-primary/5 text-primary border-primary/20">
                          {pb.source}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-mono">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {pb.resolution}
                        </span>
                        <span className="flex items-center gap-1">
                          <ShieldAlert className="w-3 h-3" /> Updated {pb.lastUpdated}
                        </span>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Button variant="ghost" className="w-full justify-between group-hover:bg-primary/10 group-hover:text-primary transition-all">
                        Open Full Playbook
                        <ChevronRight className="w-4 h-4" />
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
