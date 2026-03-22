import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { Plug, Activity, Pause, Link as LinkIcon, AlertCircle } from 'lucide-react';

export default function IntegrationsPage() {
  const integrations = [
    { name: 'Splunk Enterprise', type: 'SIEM Core', status: 'Connected', lastSync: '2 seconds ago', icon: '🟢', color: 'text-emerald-400' },
    { name: 'CrowdStrike Falcon', type: 'EDR Endpoint', status: 'Connected', lastSync: '5 mins ago', icon: '🦅', color: 'text-red-400' },
    { name: 'Palo Alto Panorama', type: 'Firewall', status: 'Paused', lastSync: '2 hours ago', icon: '🛡️', color: 'text-orange-400' },
    { name: 'Microsoft Sentinel', type: 'Cloud SIEM', status: 'Disconnected', lastSync: 'Never', icon: '☁️', color: 'text-blue-400' },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
              <Plug className="w-8 h-8 text-cyan-500" />
              INTEGRATIONS HUB
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {integrations.map((integration, index) => (
                <div key={index} className={`p-6 rounded-xl border bg-black/40 backdrop-blur-sm shadow-xl flex flex-col gap-4 transition-colors group relative overflow-hidden
                  ${integration.status === 'Connected' ? 'border-cyan-500/20 hover:border-cyan-500/50' : 
                    integration.status === 'Paused' ? 'border-orange-500/20 hover:border-orange-500/50' : 
                    'border-gray-500/20 hover:border-gray-500/50'}`}>
                  
                  <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[80px] -z-10 bg-opacity-20
                     ${integration.status === 'Connected' ? 'bg-cyan-500' : 
                       integration.status === 'Paused' ? 'bg-orange-500' : 'bg-transparent'}`} />
                  
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{integration.icon}</span>
                      <div>
                        <h3 className={`text-lg font-bold font-mono ${integration.color}`}>{integration.name}</h3>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest">{integration.type}</p>
                      </div>
                    </div>
                    
                    <span className={`px-3 py-1 text-[10px] font-bold tracking-widest uppercase rounded-full border flex items-center gap-2
                      ${integration.status === 'Connected' ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30' : 
                        integration.status === 'Paused' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' : 
                        'bg-gray-500/10 text-gray-400 border-gray-500/30'}`}>
                      {integration.status === 'Connected' && <Activity className="w-3 h-3 animate-pulse" />}
                      {integration.status === 'Paused' && <Pause className="w-3 h-3" />}
                      {integration.status === 'Disconnected' && <AlertCircle className="w-3 h-3" />}
                      {integration.status}
                    </span>
                  </div>
                  
                  <div className="text-xs text-muted-foreground font-mono mt-2">
                    Last sync: <span className="text-white">{integration.lastSync}</span>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-white/5 flex gap-2">
                    {integration.status === 'Connected' ? (
                      <button className="flex-1 bg-white/5 hover:bg-red-500/20 text-white text-xs font-bold py-2 rounded transition border border-white/5 hover:border-red-500/50 hover:text-red-400">
                        DISCONNECT
                      </button>
                    ) : (
                      <button className="flex-1 bg-cyan-600/80 hover:bg-cyan-500 text-white text-xs font-bold py-2 rounded transition shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                        CONNECT NOW
                      </button>
                    )}
                    <button className="px-4 bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white rounded border border-white/5 transition flex items-center justify-center">
                      <LinkIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
          </div>
        </main>
      </div>
    </div>
  );
}
