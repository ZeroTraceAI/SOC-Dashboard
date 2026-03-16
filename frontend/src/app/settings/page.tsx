"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Settings, 
  User, 
  ShieldCheck, 
  Bell, 
  Database, 
  Key, 
  Cpu, 
  Globe, 
  Moon, 
  Sun, 
  Terminal, 
  History, 
  Save, 
  X,
  ChevronRight,
  Monitor
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  const [theme, setTheme] = useState("dark");
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1200px] mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
                  <Settings className="w-8 h-8 text-primary" /> Settings & Configuration
                </h1>
                <p className="text-muted-foreground text-sm mt-1">Manage system preferences, user access, and global SOC configurations.</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" className="gap-2 border border-border/20 text-muted-foreground">
                  <History className="w-4 h-4" /> Reset to Default
                </Button>
                <Button size="sm" className="gap-2">
                  <Save className="w-4 h-4" /> Save Changes
                </Button>
              </div>
            </div>

            <Tabs defaultValue="general" className="space-y-6">
              <TabsList className="bg-muted/30 border border-border/20 p-1 rounded-xl">
                <TabsTrigger value="general" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Monitor className="w-4 h-4" /> General</TabsTrigger>
                <TabsTrigger value="security" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><ShieldCheck className="w-4 h-4" /> Security</TabsTrigger>
                <TabsTrigger value="notifications" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Bell className="w-4 h-4" /> Notifications</TabsTrigger>
                <TabsTrigger value="data" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Database className="w-4 h-4" /> Data Sources</TabsTrigger>
                <TabsTrigger value="users" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><User className="w-4 h-4" /> User Management</TabsTrigger>
              </TabsList>

              <TabsContent value="general" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="glass border-border/40">
                    <CardHeader>
                      <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Global Display</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold">System Theme</h4>
                          <p className="text-[11px] text-muted-foreground">Select the visual theme for the SOC dashboard.</p>
                        </div>
                        <div className="flex bg-muted/30 p-1 rounded-lg border border-border/20">
                          <Button 
                            variant={theme === "light" ? "secondary" : "ghost"} 
                            size="sm" 
                            className="h-8 gap-2"
                            onClick={() => setTheme("light")}
                          >
                            <Sun className="w-4 h-4" /> Light
                          </Button>
                          <Button 
                            variant={theme === "dark" ? "secondary" : "ghost"} 
                            size="sm" 
                            className="h-8 gap-2"
                            onClick={() => setTheme("dark")}
                          >
                            <Moon className="w-4 h-4" /> Dark
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold">Interface Language</h4>
                          <p className="text-[11px] text-muted-foreground">Choose the language for all text elements.</p>
                        </div>
                        <select className="bg-background border border-border/40 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary w-40">
                          <option>English (US)</option>
                          <option>German (DE)</option>
                          <option>Japanese (JP)</option>
                          <option>Spanish (ES)</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold">Timezone Display</h4>
                          <p className="text-[11px] text-muted-foreground">Primary timezone for log events and alerts.</p>
                        </div>
                        <select className="bg-background border border-border/40 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary w-40">
                          <option>UTC (Coordinated Universal Time)</option>
                          <option>Local Browser Time</option>
                          <option>EST (Eastern Standard Time)</option>
                        </select>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="glass border-border/40">
                    <CardHeader>
                      <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">System Performance</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold">Real-time Ingestion</h4>
                          <p className="text-[11px] text-muted-foreground">Enable live websocket data stream for the dashboard.</p>
                        </div>
                        <Switch checked={true} />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold">Animation Intensity</h4>
                          <p className="text-[11px] text-muted-foreground">Reduce motion for better system performance.</p>
                        </div>
                        <select className="bg-background border border-border/40 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary w-40">
                          <option>Standard (Neon Glow)</option>
                          <option>Minimal (Fast)</option>
                          <option>None (Accessibility)</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold">Log Buffer Size</h4>
                          <p className="text-[11px] text-muted-foreground">Maximum lines stored in browser memory.</p>
                        </div>
                        <select className="bg-background border border-border/40 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary w-40">
                          <option>5,000 Lines</option>
                          <option>10,000 Lines</option>
                          <option>50,000 Lines</option>
                        </select>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="glass border-border/40">
                  <CardHeader>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Advanced API Access</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Main Backend URL</label>
                      <div className="flex gap-3">
                        <Input defaultValue="http://localhost:8000" className="bg-background/40 border-border/20 font-mono text-sm flex-1" />
                        <Button variant="outline" className="gap-2 border-border/20"><Terminal className="w-4 h-4" /> Test Connection</Button>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">API Bearer Token</label>
                      <div className="flex gap-3">
                        <Input type="password" value="sk-cvs-**************************" readOnly className="bg-background/40 border-border/20 font-mono text-sm flex-1" />
                        <Button variant="outline" className="gap-2 border-border/20"><Key className="w-4 h-4" /> Regenerate</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="space-y-6">
                <Card className="glass border-border/40">
                  <CardHeader>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Security Policies</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold">Mandatory MFA</h4>
                        <p className="text-[11px] text-muted-foreground">Force all analysts to use multi-factor authentication.</p>
                      </div>
                      <Switch checked={true} />
                    </div>
                    <div className="flex items-center justify-between border-t border-border/10 pt-4">
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold">Session Timeout</h4>
                        <p className="text-[11px] text-muted-foreground">Inactivity period before automatic logout.</p>
                      </div>
                      <select className="bg-background border border-border/40 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary w-40">
                        <option>30 Minutes</option>
                        <option>1 Hour</option>
                        <option>4 Hours</option>
                        <option>Never (Not Recommended)</option>
                      </select>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
