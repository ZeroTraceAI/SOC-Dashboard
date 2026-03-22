import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { Terminal, Download, Search, Settings as SettingsIcon, Filter } from 'lucide-react';

export default function LogExplorerPage() {
  const dummyLogs = [
    "[10:45:01 INFO]   Network connection established on port 443 (TCP)",
    "[10:45:03 WARN]   Suspicious packet length detected from 192.168.1.100",
    "[10:45:05 ERROR]  Authentication failed for user 'admin' from 10.0.8.5",
    "[10:45:10 INFO]   Firewall rule updated: BLOCK src=10.0.8.5",
    "[10:46:00 INFO]   System health check passed successfully",
    "[10:48:12 CRIT]   Splunk webhook trigger: Event mapped to EVT-XYZ123",
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 p-6 scrollbar-hide flex flex-col h-full overflow-hidden">
          <div className="max-w-[1600px] mx-auto w-full h-full flex flex-col gap-4">
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-gray-400 to-white bg-clip-text text-transparent flex items-center gap-3">
              <Terminal className="w-8 h-8 text-gray-400" />
              LOG EXPLORER
            </h1>
            
            {/* Toolbar */}
            <div className="flex flex-wrap gap-4 items-center justify-between p-4 bg-black/40 border border-white/5 rounded-xl backdrop-blur-sm shadow-xl">
              <div className="flex gap-2 flex-1 max-w-md">
                <div className="relative w-full">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input type="text" placeholder="Search logs..." className="w-full bg-white/5 border border-white/10 rounded overflow-hidden p-2 pl-9 text-xs focus:outline-none focus:ring-1 focus:ring-gray-500/50 text-white placeholder-gray-500 font-mono tracking-widest" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="bg-white/5 hover:bg-white/10 text-muted-foreground transition px-3 py-2 rounded text-xs flex gap-2 border border-white/5 font-bold">
                  <Filter className="w-4 h-4" /> FILTERS
                </button>
                <button className="bg-gradient-to-tr from-gray-800 to-gray-600 hover:from-gray-700 hover:to-gray-500 text-white transition px-3 py-2 rounded text-xs flex gap-2 border border-white/10 shadow-[0_0_10px_rgba(255,255,255,0.05)] font-bold">
                  <Download className="w-4 h-4" /> EXPORT
                </button>
              </div>
            </div>

            {/* Terminal Window */}
            <div className="flex-1 rounded-xl border border-white/10 bg-[#0c0c0c] overflow-hidden flex flex-col shadow-2xl relative group">
              <div className="bg-[#1a1a1a] border-b border-white/5 p-2 flex items-center gap-2">
                <div className="pl-2 flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="flex-1 text-center text-[10px] text-gray-500 font-mono">root@sys-log-manager:~</div>
              </div>
              <div className="p-4 font-mono text-xs overflow-y-auto flex-1 space-y-1 relative">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20" />
                {dummyLogs.map((log, i) => (
                  <div key={i} className="flex hover:bg-white/5 px-2 py-0.5 rounded transition">
                    <span className={`${
                      log.includes('ERROR') ? 'text-red-400' :
                      log.includes('WARN') ? 'text-yellow-400' :
                      log.includes('CRIT') ? 'text-purple-400' : 'text-emerald-400'
                    }`}>{log}</span>
                  </div>
                ))}
                <div className="animate-pulse flex items-center gap-2 pl-2 mt-2">
                  <span className="text-gray-500">_</span>
                </div>
              </div>
            </div>
            
          </div>
        </main>
      </div>
    </div>
  );
}
