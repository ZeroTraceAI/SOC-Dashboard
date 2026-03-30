import { useState, useEffect } from "react";
import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { ShieldAlert, BrainCircuit, Activity, AlertTriangle, Cpu, TerminalSquare, RefreshCw, Loader2 } from 'lucide-react';
import { metricsApi } from '../services/api';

export default function AIInsightsPage() {
  const [loading, setLoading] = useState(true);
  const [riskScore, setRiskScore] = useState(85);
  const [insights, setInsights] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAIInsights = async () => {
      try {
        setLoading(true);
        const response = await metricsApi.getDashboard();
        const data = response.data?.data;

        if (data?.aiInsights) {
          setInsights(data.aiInsights);
        }
        if (data?.riskScore) {
          setRiskScore(data.riskScore);
        }
      } catch (err) {
        console.error('Error fetching AI insights:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAIInsights();
  }, []);

  const defaultInsights = [
    {
      id: 1,
      analysis: "Analysis 143",
      description: "An unusual pattern of outbound connections to Russian IP addresses was detected over the last 24 hours. The AI model assigns a 94% confidence score that this is part of a coordinated lateral movement phase related to an advanced persistent threat (APT).",
      recommendation: "Immediately block egress ports 4444 and 8080. Isolate the affected subnet (10.0.4.x) and trigger the Automated Playbook for APT Containment."
    },
    {
      id: 2,
      analysis: "Analysis 144",
      description: "Multiple failed authentication attempts followed by a successful login from a new geographic location. This pattern is consistent with credential stuffing attacks.",
      recommendation: "Enforce MFA for affected users and review recent login activity."
    }
  ];

  const displayInsights = insights.length > 0 ? insights : defaultInsights;
  const riskLevel = riskScore >= 70 ? 'CRITICAL STATE' : riskScore >= 40 ? 'ELEVATED' : 'NORMAL';

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-indigo-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                <BrainCircuit className="w-8 h-8 text-indigo-500" />
                AI THREAT INSIGHTS
              </h1>
            </div>

            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-sm text-destructive">Error loading AI insights: {error}</p>
              </div>
            )}
            
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="w-12 h-12 animate-spin text-indigo-500" />
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Daily Briefings */}
                <div className="lg:col-span-2 space-y-4">
                  {displayInsights.map((insight, index) => (
                    <div 
                      key={insight.id || index} 
                      className="p-6 rounded-xl border border-indigo-500/20 bg-indigo-500/5 backdrop-blur-sm shadow-xl relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <BrainCircuit className="w-32 h-32" />
                      </div>
                      <h3 className="text-sm font-semibold text-indigo-400 mb-4 uppercase tracking-widest flex items-center gap-2">
                        <TerminalSquare className="w-4 h-4" /> {insight.analysis}
                      </h3>
                      <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                        <p>
                          <strong className="text-white">{insight.description || insight.description}</strong>
                        </p>
                        {insight.recommendation && (
                          <p>
                            <strong className="text-white">Recommendation:</strong> {insight.recommendation}
                          </p>
                        )}
                      </div>
                      <button className="mt-6 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2 px-4 rounded transition-all shadow-lg shadow-indigo-500/30">
                        EXECUTE CONTAINMENT PLAYBOOK
                      </button>
                    </div>
                  ))}
                </div>

                {/* Anomaly Score */}
                <div className="p-6 rounded-xl border border-white/5 bg-black/40 backdrop-blur-sm shadow-xl flex flex-col items-center flex-1 justify-center">
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle className="text-white/5" strokeWidth="8" stroke="currentColor" fill="transparent" r="58" cx="64" cy="64"/>
                      <circle 
                        className="text-red-500" 
                        strokeWidth="8" 
                        strokeDasharray="364" 
                        strokeDashoffset={364 - (364 * riskScore / 100)} 
                        strokeLinecap="round" 
                        stroke="currentColor" 
                        fill="transparent" 
                        r="58" 
                        cx="64" 
                        cy="64"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-black text-red-500">{riskScore}</span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Risk Score</span>
                    </div>
                  </div>
                  <div className="mt-8 text-center">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
                      riskLevel === 'CRITICAL STATE' 
                        ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                        : riskLevel === 'ELEVATED'
                        ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                        : 'bg-green-500/10 text-green-400 border-green-500/20'
                    }`}>
                      <AlertTriangle className="w-3 h-3" /> {riskLevel}
                    </span>
                  </div>

                  {/* AI Stats */}
                  <div className="mt-8 w-full space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-muted-foreground">Models Active</span>
                      <span className="text-white font-mono">4</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-muted-foreground">Patterns Analyzed</span>
                      <span className="text-white font-mono">12.4K</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-muted-foreground">Threats Detected</span>
                      <span className="text-red-400 font-mono">23</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
