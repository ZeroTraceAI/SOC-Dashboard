import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { ShieldAlert, BrainCircuit, Activity, AlertTriangle, Cpu, TerminalSquare } from 'lucide-react';

export default function AIInsightsPage() {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-indigo-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
              <BrainCircuit className="w-8 h-8 text-indigo-500" />
              AI THREAT INSIGHTS
            </h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Daily Briefing */}
              <div className="lg:col-span-2 p-6 rounded-xl border border-indigo-500/20 bg-indigo-500/5 backdrop-blur-sm shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <BrainCircuit className="w-32 h-32" />
                </div>
                <h3 className="text-sm font-semibold text-indigo-400 mb-4 uppercase tracking-widest flex items-center gap-2">
                  <TerminalSquare className="w-4 h-4" /> AI Daily Briefing
                </h3>
                <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-white">Analysis 143:</strong> An unusual pattern of outbound connections to Russian IP addresses was detected over the last 24 hours. The AI model assigns a 94% confidence score that this is part of a coordinated lateral movement phase related to an advanced persistent threat (APT).
                  </p>
                  <p>
                    <strong className="text-white">Recommendation:</strong> Immediately block egress ports 4444 and 8080. Isolate the affected subnet (10.0.4.x) and trigger the Automated Playbook for APT Containment.
                  </p>
                </div>
                <button className="mt-6 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2 px-4 rounded transition-all shadow-lg shadow-indigo-500/30">
                  EXECUTE CONTAINMENT PLAYBOOK
                </button>
              </div>

              {/* Anomaly Score */}
              <div className="p-6 rounded-xl border border-white/5 bg-black/40 backdrop-blur-sm shadow-xl flex flex-col items-center flex-1 justify-center">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle className="text-white/5" strokeWidth="8" stroke="currentColor" fill="transparent" r="58" cx="64" cy="64"/>
                    <circle className="text-red-500" strokeWidth="8" strokeDasharray="364" strokeDashoffset="54" strokeLinecap="round" stroke="currentColor" fill="transparent" r="58" cx="64" cy="64"/>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-red-500">85</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Risk Score</span>
                  </div>
                </div>
                <div className="mt-8 text-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-medium border border-red-500/20">
                    <AlertTriangle className="w-3 h-3" /> CRITICAL STATE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
