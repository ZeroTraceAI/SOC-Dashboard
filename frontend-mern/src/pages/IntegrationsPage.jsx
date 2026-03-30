import { useState, useEffect } from "react";
import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { Plug, Activity, Pause, Link as LinkIcon, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { integrationsApi } from '../services/api';

const defaultIntegrations = [
  { name: 'Splunk Enterprise', type: 'SIEM Core', status: 'Connected', lastSync: '2 seconds ago', icon: '🟢', color: 'text-emerald-400', enabled: true },
  { name: 'CrowdStrike Falcon', type: 'EDR Endpoint', status: 'Connected', lastSync: '5 mins ago', icon: '🦅', color: 'text-red-400', enabled: true },
  { name: 'Palo Alto Panorama', type: 'Firewall', status: 'Paused', lastSync: '2 hours ago', icon: '🛡️', color: 'text-orange-400', enabled: false },
  { name: 'Microsoft Sentinel', type: 'Cloud SIEM', status: 'Disconnected', lastSync: 'Never', icon: '☁️', color: 'text-blue-400', enabled: false },
];

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState(defaultIntegrations);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchIntegrationStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await integrationsApi.getSplunkStatus();
      if (response.data?.data) {
        const splunkData = response.data.data;
        setIntegrations(prev => prev.map(int => {
          if (int.name === 'Splunk Enterprise') {
            return {
              ...int,
              status: splunkData.connected ? 'Connected' : 'Disconnected',
              lastSync: splunkData.lastEvent ? new Date(splunkData.lastEvent).toLocaleString() : 'Never'
            };
          }
          return int;
        }));
      }
    } catch (err) {
      console.error('Error fetching integration status:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIntegrationStatus();
  }, []);

  const handleToggleConnection = (integrationName) => {
    setIntegrations(prev => prev.map(int => {
      if (int.name === integrationName) {
        return {
          ...int,
          status: int.status === 'Connected' ? 'Disconnected' : 'Connected',
          lastSync: int.status === 'Connected' ? 'Never' : 'Just now'
        };
      }
      return int;
    }));
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent flex items-center gap-3">
                <Plug className="w-8 h-8 text-cyan-500" />
                INTEGRATIONS HUB
              </h1>
              <button 
                onClick={fetchIntegrationStatus}
                className="bg-white/5 hover:bg-white/10 text-white p-2 rounded transition border border-white/10"
                title="Refresh status"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
            
            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-destructive" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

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
                      <button 
                        onClick={() => handleToggleConnection(integration.name)}
                        className="flex-1 bg-white/5 hover:bg-red-500/20 text-white text-xs font-bold py-2 rounded transition border border-white/5 hover:border-red-500/50 hover:text-red-400"
                      >
                        DISCONNECT
                      </button>
                    ) : (
                      <button 
                        onClick={() => handleToggleConnection(integration.name)}
                        className="flex-1 bg-cyan-600/80 hover:bg-cyan-500 text-white text-xs font-bold py-2 rounded transition shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                      >
                        {integration.status === 'Paused' ? 'RESUME' : 'CONNECT NOW'}
                      </button>
                    )}
                    <button className="px-4 bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white rounded border border-white/5 transition flex items-center justify-center">
                      <LinkIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Integration Documentation */}
            <div className="mt-8 p-6 rounded-xl border border-white/5 bg-black/40 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                Available Integrations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="p-3 bg-white/5 rounded-lg">
                  <h4 className="font-bold text-white">Splunk</h4>
                  <p className="text-muted-foreground text-xs">SIEM integration for event collection and analysis</p>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <h4 className="font-bold text-white">REST API</h4>
                  <p className="text-muted-foreground text-xs">Generic webhook receiver for custom integrations</p>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <h4 className="font-bold text-white">Socket.IO</h4>
                  <p className="text-muted-foreground text-xs">Real-time event streaming</p>
                </div>
              </div>
            </div>
            
          </div>
        </main>
      </div>
    </div>
  );
}
