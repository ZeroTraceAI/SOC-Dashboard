import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { BookOpen, Copy, CheckCircle2, Play } from 'lucide-react';

export default function PlaybooksPage() {
  const playbooks = [
    { id: 'PB-01', title: 'Malware Containment', description: 'Automated response protocol for isolating and eradicating ransomware.', status: 'Active' },
    { id: 'PB-02', title: 'Phishing Investigation', description: 'Steps to analyze headers, extract indicators, and block sender.', status: 'Active' },
    { id: 'PB-03', title: 'DDoS Mitigation', description: 'Rate limiting and traffic rerouting instructions during volumetric attacks.', status: 'Draft' },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-emerald-500" />
                PLAYBOOK ENGINE
              </h1>
              <button className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2 px-4 rounded transition-all shadow-[0_0_15px_rgba(16,185,129,0.5)] flex items-center gap-2">
                <span className="text-lg leading-none mb-0.5">+</span> NEW PLAYBOOK
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {playbooks.map(pb => (
                <div key={pb.id} className="p-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-sm shadow-xl group hover:border-emerald-500/50 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono text-emerald-400 tracking-widest">{pb.id}</span>
                    <span className={`text-[10px] uppercase px-2 py-0.5 rounded-full ${pb.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-muted-foreground'}`}>{pb.status}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{pb.title}</h3>
                  <p className="text-sm text-muted-foreground mb-6 line-clamp-3">{pb.description}</p>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 bg-white/5 hover:bg-emerald-500/20 text-white text-xs font-bold py-2 px-3 rounded flex items-center justify-center gap-2 transition-colors border border-white/5 group-hover:border-emerald-500/30">
                      <Play className="w-3 h-3" /> Execute
                    </button>
                    <button className="bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white p-2 text-xs rounded transition-colors border border-white/5">
                      <Copy className="w-4 h-4" />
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
