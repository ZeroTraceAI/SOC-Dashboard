import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { Settings, Save, AlertTriangle } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-gray-400 to-white bg-clip-text text-transparent mb-6 flex items-center gap-3">
              <Settings className="w-8 h-8 text-gray-400" />
              SETTINGS & CONFIGURATION
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* API settings */}
              <div className="p-6 rounded-xl border border-white/5 bg-black/40 backdrop-blur-sm shadow-xl flex flex-col gap-4">
                <h3 className="text-lg font-bold text-white border-b border-white/10 pb-2">API Integrations</h3>
                
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Splunk Webhook URL</label>
                    <div className="flex bg-white/5 rounded border border-white/10 p-2">
                       <code className="text-sm text-cyan-400 w-full truncate block bg-transparent border-none focus:outline-none placeholder-gray-600">https://your-domain.com/api/integrations/splunk</code>
                    </div>
                  </div>
                  
                  <div className="space-y-1 pt-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Global Retention Policy</label>
                    <select className="w-full bg-[#111] p-2 rounded border border-white/10 text-white text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                      <option>90 Days (Standard)</option>
                      <option>180 Days (Compliance)</option>
                      <option>365 Days (Archival)</option>
                    </select>
                  </div>
                </div>

                <div className="mt-auto pt-4 flex gap-2 justify-end">
                   <button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold py-2 px-6 rounded text-xs transition shadow-[0_0_10px_rgba(6,182,212,0.3)] flex items-center gap-2">
                     <Save className="w-4 h-4" /> SAVE CHANGES
                   </button>
                </div>
              </div>
              
              {/* Danger zone */}
              <div className="p-6 rounded-xl border border-red-500/20 bg-red-500/5 backdrop-blur-sm shadow-xl flex flex-col gap-4">
                <h3 className="text-lg font-bold text-red-500 border-b border-red-500/20 pb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5"/> Danger Zone
                </h3>
                
                <p className="text-sm text-gray-400">
                  These settings affect global data retention. Proceed with caution. All actions are final and logged for audit.
                </p>
                
                <div className="mt-auto pt-4 space-y-3">
                   <button className="w-full border border-red-500/50 hover:bg-red-500 hover:text-white text-red-500 font-bold py-2 px-6 rounded text-xs transition">
                     PURGE ORPHANED LOGS
                   </button>
                   <button className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-6 rounded text-xs transition border border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                     FACTORY RESET SYSTEM
                   </button>
                </div>
              </div>
            </div>
            
          </div>
        </main>
      </div>
    </div>
  );
}
