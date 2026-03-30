import { useState, useEffect } from 'react';
import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { ShieldAlert, Plus, CheckCircle2, ChevronRight, User, AlertCircle, RefreshCw } from 'lucide-react';
import { incidentsApi } from '../services/api';

function formatTimeAgo(dateString) {
  if (!dateString) return 'Unknown';
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);
  
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      setError(null);
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await incidentsApi.getAll(params);
      setIncidents(response.data?.data || []);
    } catch (err) {
      console.error('Error fetching incidents:', err);
      setError(err.response?.data?.error || 'Failed to load incidents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, [filter]);

  const handleStatusChange = async (incidentId, newStatus) => {
    try {
      await incidentsApi.update(incidentId, { status: newStatus });
      setIncidents(prev => prev.map(inc => 
        inc.id === incidentId ? { ...inc, status: newStatus } : inc
      ));
    } catch (err) {
      console.error('Error updating incident:', err);
    }
  };

  const getSeverityClass = (severity) => {
    switch (severity?.toUpperCase()) {
      case 'CRITICAL':
      case 'P1':
        return 'bg-red-500/20 text-red-500 border border-red-500/50';
      case 'HIGH':
      case 'P2':
        return 'bg-orange-500/20 text-orange-500 border border-orange-500/50';
      case 'MEDIUM':
      case 'P3':
        return 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/50';
      default:
        return 'bg-green-500/20 text-green-500 border border-green-500/50';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'INVESTIGATING':
      case 'OPEN':
      case 'IN_PROGRESS':
        return 'bg-blue-500';
      case 'TRIAGED':
      case 'ACKNOWLEDGED':
        return 'bg-yellow-500';
      case 'RESOLVED':
      case 'CLOSED':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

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
              <div className="flex items-center gap-3">
                <button 
                  onClick={fetchIncidents}
                  className="bg-white/5 hover:bg-white/10 text-white p-2 rounded transition border border-white/10"
                  title="Refresh"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="Open">Open</option>
                  <option value="Investigating">Investigating</option>
                  <option value="Triaged">Triaged</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
                <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2 px-4 rounded transition-all shadow-[0_0_15px_rgba(59,130,246,0.5)] flex items-center gap-2">
                  <Plus className="w-4 h-4" /> NEW INCIDENT
                </button>
              </div>
            </div>
            
            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-destructive" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <div className="rounded-xl border border-white/5 bg-black/40 backdrop-blur-sm shadow-xl overflow-hidden">
              {loading ? (
                <div className="p-8 text-center">
                  <RefreshCw className="w-8 h-8 animate-spin mx-auto text-blue-500" />
                  <p className="text-muted-foreground mt-2">Loading incidents...</p>
                </div>
              ) : incidents.length === 0 ? (
                <div className="p-8 text-center">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-green-500" />
                  <p className="text-muted-foreground mt-2">No incidents found</p>
                </div>
              ) : (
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
                    {incidents.map((inc, index) => (
                      <tr key={inc.id || index} className="border-b border-white/5 hover:bg-white/5 transition duration-150">
                        <td className="px-6 py-4 font-mono text-blue-400">{inc.id}</td>
                        <td className="px-6 py-4 font-semibold text-white">{inc.title}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-[10px] font-bold tracking-wider ${getSeverityClass(inc.severity)}`}>
                            {inc.severity || 'LOW'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${getStatusColor(inc.status)} ${inc.status === 'Open' || inc.status === 'Investigating' ? 'animate-pulse' : ''}`}></span>
                            {inc.status || 'Unknown'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-500" />
                            <span className={`${!inc.assigned_to ? 'text-gray-500 italic' : ''}`}>
                              {inc.assigned_to || 'Unassigned'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-xs tabular-nums text-gray-400">
                          {formatTimeAgo(inc.createdAt)}
                        </td>
                        <td className="px-6 py-4">
                          <button className="p-2 hover:bg-blue-500/20 hover:text-blue-400 rounded transition border border-transparent hover:border-blue-500/50">
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            
          </div>
        </main>
      </div>
    </div>
  );
}
