import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { ClipboardList, CheckCircle2, AlertCircle, FileText } from 'lucide-react';

export default function CompliancePage() {
  const compliance = [
    { framework: 'SOC 2 Type II', score: 98, status: 'Compliant' },
    { framework: 'ISO 27001', score: 100, status: 'Compliant' },
    { framework: 'GDPR / CCPA', score: 85, status: 'Needs Review' },
    { framework: 'NIST CSF', score: 92, status: 'Compliant' },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-teal-400 to-emerald-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
              <ClipboardList className="w-8 h-8 text-teal-500" />
              COMPLIANCE & REPORTS
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {compliance.map((item, index) => (
                <div key={index} className="p-6 rounded-xl border border-white/5 bg-black/40 backdrop-blur-sm shadow-xl flex flex-col gap-4 group hover:border-teal-500/30 transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="text-3xl">
                      {item.status === 'Compliant' ? <CheckCircle2 className="w-8 h-8 text-emerald-500" /> : <AlertCircle className="w-8 h-8 text-yellow-500" />}
                    </span>
                    <span className={`text-2xl font-black ${item.status === 'Compliant' ? 'text-emerald-500' : 'text-yellow-500'}`}>{item.score}%</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{item.framework}</h3>
                    <p className={`text-[10px] uppercase tracking-widest mt-1
                      ${item.status === 'Compliant' ? 'text-emerald-400/80' : 'text-yellow-400/80'}`}>
                      STATUS: {item.status}
                    </p>
                  </div>
                  <div className="mt-2 pt-4 border-t border-white/5 flex gap-2">
                    <button className="flex-1 bg-white/5 hover:bg-teal-500/20 text-white text-[10px] font-bold py-2 rounded transition flex items-center justify-center gap-2 border border-white/5">
                      <FileText className="w-3 h-3" /> View Controls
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
