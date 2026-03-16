"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { KPICards } from "@/components/dashboard/KPICards";
import { Charts } from "@/components/dashboard/Charts";
import { AlertFeed } from "@/components/dashboard/AlertFeed";
import { useSocket } from "@/hooks/useSocket";
import { motion } from "framer-motion";

export default function Home() {
  const { events, metrics, isConnected } = useSocket();

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Dashboard Area */}
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6">
            {/* Top Bar with Connection Status */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
              <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary-foreground bg-clip-text text-transparent">
                  VIGILANCE COMMAND
                </h1>
                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-[0.2em]">Security Operations Center Dashboard</p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full border border-white/5 shadow-sm">
                  <div className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.5)] animate-pulse'}`} />
                  <span className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-widest">
                    {isConnected ? "Engine: Connected" : "Engine: Disconnected"}
                  </span>
                </div>
                
                <div className="hidden lg:flex items-center gap-4 text-[9px] font-bold text-muted-foreground/40 tracking-widest uppercase">
                  <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-primary" /> SYSTEM NOMINAL</span>
                  <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-emerald-500" /> SENSORS ACTIVE</span>
                </div>
              </div>
            </div>

            {/* KPI Cards Row */}
            <KPICards metrics={metrics} />

            {/* Charts Section */}
            <Charts />

            {/* Alerts Feed Section */}
            <div className="h-[500px]">
              <AlertFeed events={events} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
