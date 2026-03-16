"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  ShieldAlert, 
  Clock, 
  Target, 
  Zap, 
  Download, 
  Filter, 
  Calendar,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from "recharts";

const performanceData = [
  { day: "Mon", mttd: 12, mttr: 45 },
  { day: "Tue", mttd: 15, mttr: 38 },
  { day: "Wed", mttd: 10, mttr: 52 },
  { day: "Thu", mttd: 8, mttr: 30 },
  { day: "Fri", mttd: 20, mttr: 65 },
  { day: "Sat", mttd: 5, mttr: 20 },
  { day: "Sun", mttd: 7, mttr: 15 },
];

const threatDistribution = [
  { name: "Phishing", value: 450, color: "#00D4FF" },
  { name: "Malware", value: 300, color: "#FF3B30" },
  { name: "DDoS", value: 200, color: "#FFB800" },
  { name: "Insider", value: 100, color: "#00FF41" },
  { name: "Other", value: 50, color: "#94A3B8" },
];

export default function AnalyticsPage() {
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
                  <BarChart3 className="w-8 h-8 text-primary" /> Analytics & Statistics
                </h1>
                <p className="text-muted-foreground text-sm mt-1">Deep-dive into SOC performance metrics, threat trends, and historical data.</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="gap-2 border-border/40">
                  <Calendar className="w-4 h-4" /> Last 30 Days
                </Button>
                <Button variant="outline" size="sm" className="gap-2 border-border/40">
                  <Filter className="w-4 h-4" /> Filter Data
                </Button>
                <Button size="sm" className="gap-2">
                  <Download className="w-4 h-4" /> Export Report
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Alerts (30d)", value: "14,245", trend: "+12.5%", isUp: true, color: "text-primary" },
                { label: "Critical Incidents", value: "42", trend: "-5.2%", isUp: false, color: "text-destructive" },
                { label: "Avg. MTTD", value: "12m 45s", trend: "-15.0%", isUp: false, color: "text-emerald-500" },
                { label: "Avg. MTTR", value: "1h 24m", trend: "+2.1%", isUp: true, color: "text-amber-500" },
              ].map((stat, i) => (
                <Card key={i} className="glass border-border/40">
                  <CardContent className="p-4 flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</span>
                    <div className="flex items-center justify-between mt-1">
                      <span className={cn("text-2xl font-mono font-bold tracking-tight", stat.color)}>{stat.value}</span>
                      <div className={cn(
                        "flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full",
                        stat.isUp ? "bg-emerald-500/10 text-emerald-500" : "bg-destructive/10 text-destructive"
                      )}>
                        {stat.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {stat.trend}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* MTTD vs MTTR Trend */}
              <Card className="lg:col-span-2 glass border-border/40">
                <CardHeader>
                  <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center justify-between">
                    SOC Performance Trends (7 Days)
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-primary" /> <span className="text-[10px] uppercase tracking-widest text-muted-foreground">MTTD</span></div>
                      <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-destructive" /> <span className="text-[10px] uppercase tracking-widest text-muted-foreground">MTTR</span></div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={performanceData}>
                      <defs>
                        <linearGradient id="colorMttd" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#00D4FF" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorMttr" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FF3B30" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#FF3B30" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                      <XAxis dataKey="day" stroke="#64748B" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis stroke="#64748B" fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#0A0F1E", border: "1px solid #1E293B", borderRadius: "8px" }}
                        itemStyle={{ fontSize: "12px" }}
                      />
                      <Area type="monotone" dataKey="mttd" stroke="#00D4FF" strokeWidth={2} fillOpacity={1} fill="url(#colorMttd)" />
                      <Area type="monotone" dataKey="mttr" stroke="#FF3B30" strokeWidth={2} fillOpacity={1} fill="url(#colorMttr)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Threat Category Distribution */}
              <Card className="glass border-border/40">
                <CardHeader>
                  <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                    Alert Type Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={threatDistribution}
                        innerRadius={80}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {threatDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#0A0F1E", border: "1px solid #1E293B", borderRadius: "8px" }}
                        itemStyle={{ fontSize: "12px" }}
                      />
                      <Legend 
                        layout="vertical" 
                        verticalAlign="middle" 
                        align="right"
                        iconType="circle"
                        formatter={(value) => <span className="text-[10px] uppercase font-bold text-muted-foreground">{value}</span>}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass border-border/40">
                <CardHeader>
                  <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" /> Top Attacked Assets
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border/20">
                    {[
                      { asset: "WEB-FRONT-01", type: "Server", risk: 92, alerts: 1245 },
                      { asset: "SQL-DB-PRIMARY", type: "Database", risk: 85, alerts: 842 },
                      { asset: "DC-CONTROLLER-01", type: "Active Directory", risk: 78, alerts: 432 },
                      { asset: "VPN-GATEWAY-X", type: "Network", risk: 64, alerts: 312 },
                    ].map((item, i) => (
                      <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/10 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                            <Activity className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <div className="text-sm font-bold">{item.asset}</div>
                            <div className="text-[10px] text-muted-foreground uppercase tracking-widest">{item.type}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-8">
                          <div className="text-right">
                            <div className="text-[10px] uppercase font-bold text-muted-foreground">Alerts</div>
                            <div className="text-sm font-mono font-bold text-foreground">{item.alerts}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-[10px] uppercase font-bold text-muted-foreground">Risk Score</div>
                            <div className={cn(
                              "text-sm font-mono font-bold",
                              item.risk >= 90 ? "text-destructive" :
                              item.risk >= 80 ? "text-orange-500" :
                              "text-amber-500"
                            )}>{item.risk}</div>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass border-border/40">
                <CardHeader>
                  <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Zap className="w-4 h-4 text-primary" /> Automation Efficiency
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {[
                    { label: "Alert Triage Automation", value: 85, count: "12.4k/14.2k" },
                    { label: "Automated Containment", value: 64, count: "423/654" },
                    { label: "Report Generation", value: 100, count: "142/142" },
                    { label: "Threat Intelligence Enrichment", value: 92, count: "13.1k/14.2k" },
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold uppercase tracking-widest text-muted-foreground">{item.label}</span>
                        <div className="flex items-center gap-4 font-mono">
                          <span className="text-muted-foreground text-[10px]">{item.count}</span>
                          <span className="text-primary font-bold">{item.value}%</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-muted/20 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-primary"
                          initial={{ width: 0 }}
                          animate={{ width: `${item.value}%` }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                        />
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg flex items-center justify-between">
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold uppercase tracking-widest">Time Saved by SOAR</h4>
                      <p className="text-[10px] text-muted-foreground">Estimated human hours saved this month</p>
                    </div>
                    <div className="text-3xl font-mono font-bold text-primary">1,245h</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
