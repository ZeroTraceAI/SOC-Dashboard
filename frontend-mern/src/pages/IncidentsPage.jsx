import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { ShieldAlert, Plus, CheckCircle2, ChevronRight, User } from 'lucide-react';

export default function IncidentsPage() {
  const mockIncidents = [
    { id: 'INC-202X-09', title: 'Ransomware Outbreak on Subnet 4', status: 'Investigating', assignee: 'Jane D.', severity: 'CRITICAL', time: '10m ago' },
    { id: 'INC-202X-08', title: 'Suspicious Admin Login', status: 'Triaged', assignee: 'Unassigned', severity: 'HIGH', time: '2h ago' },
    { id: 'INC-202X-07', title: 'Multiple Failed Logins', status: 'Closed', assignee: 'System', severity: 'LOW', time: '1d ago' },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent flex items-center gap-3">
                <ShieldAlert className="w-8 h-8 text-blue-500" />
                INCIDENT MANAGEMENT
              </h1>
              <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2 px-4 rounded transition-all shadow-[0_0_15px_rgba(59,130,246,0.5)] flex items-center gap-2">
                <Plus className="w-4 h-4" /> NEW INCIDENT
              </button>
            </div>
            
            <div className="rounded-xl border border-white/5 bg-black/40 backdrop-blur-sm shadow-xl p-4 overflow-hidden">
              <table className="w-full text-left text-sm text-gray-300">
                <thead className="text-xs uppercase bg-white/5 text-gray-400 font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4 rounded-tl-lg">Incident ID</th>
                    <th className="px-6 py-4">Title</th>
                    <th className="px-6 py-4">Severity</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Assignee</th>
                    <th className="px-6 py-4">Time</th>
                    <th className="px-6 py-4 rounded-tr-lg">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {mockIncidents.map((inc, index) => (
                    <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition duration-150">
                      <td className="px-6 py-4 font-mono text-blue-400">{inc.id}</td>
                      <td className="px-6 py-4 font-semibold text-white">{inc.title}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold tracking-wider
                          ${inc.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-500 border border-red-500/50' : 
                            inc.severity === 'HIGH' ? 'bg-orange-500/20 text-orange-500 border border-orange-500/50' : 
                            'bg-green-500/20 text-green-500 border border-green-500/50'}`}>
                          {inc.severity}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${inc.status === 'Closed' ? 'bg-green-500' : 'bg-blue-500 animate-pulse'}`}></span>
                          {inc.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-gray-500" />
                          <span className={`${inc.assignee === 'Unassigned' ? 'text-gray-500 italic' : ''}`}>{inc.assignee}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs tabular-nums text-gray-400">{inc.time}</td>
                      <td className="px-6 py-4">
                        <button className="p-2 hover:bg-blue-500/20 hover:text-blue-400 rounded transition border border-transparent hover:border-blue-500/50">
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
          </div>
        </main>
      </div>
    </div>
  );
}
