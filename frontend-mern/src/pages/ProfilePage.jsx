import { useAuth } from '../services/AuthContext';
import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { 
  User, 
  Mail, 
  Shield, 
  Calendar, 
  MapPin, 
  Briefcase, 
  Phone, 
  Award, 
  Clock, 
  Activity,
  ChevronRight,
  Edit,
  ExternalLink
} from 'lucide-react';
import { cn } from '../utils/utils';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Mock activity data
  const activities = [
    { id: 1, type: 'incident', action: 'Resolved critical incident', target: 'INC-2024-089', time: '2 hours ago', status: 'completed' },
    { id: 2, type: 'alert', action: 'Investigated suspicious login', target: 'User: jsmith_admin', time: '5 hours ago', status: 'resolved' },
    { id: 3, type: 'playbook', action: 'Executed automated response', target: 'Phishing Remediation', time: '1 day ago', status: 'completed' },
    { id: 4, type: 'system', action: 'Updated security policy', target: 'WAF Rule #442', time: '2 days ago', status: 'completed' },
  ];

  const stats = [
    { label: 'Incidents Resolved', value: '124', icon: Shield, color: 'text-primary' },
    { label: 'Alerts Triaged', value: '1.2k', icon: Activity, color: 'text-amber-500' },
    { label: 'Reliability Score', value: '98.5%', icon: Award, color: 'text-emerald-500' },
    { label: 'Total Activity', value: '3,442', icon: Clock, color: 'text-cyan-500' },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1400px] mx-auto space-y-8">
            {/* Profile Header Card */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 via-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
              <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                  {/* Avatar Section */}
                  <div className="relative">
                    <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary/30 to-purple-500/30 flex items-center justify-center border border-white/10 overflow-hidden group/avatar">
                      {user?.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-5xl font-bold bg-gradient-to-br from-primary to-purple-400 bg-clip-text text-transparent">
                          {user?.name?.charAt(0).toUpperCase()}
                        </span>
                      )}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/avatar:opacity-100 transition-opacity flex items-center justify-center">
                        <Edit className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-emerald-500 w-6 h-6 rounded-full border-4 border-[#0a0a0a] flex items-center justify-center">
                       <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  {/* Info Section */}
                  <div className="flex-1 text-center md:text-left space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
                      <div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1">
                          {user?.name || 'Security Professional'}
                        </h1>
                        <p className="text-primary font-mono text-sm tracking-widest uppercase">
                          {user?.jobTitle || 'Senior Security Analyst'} • {user?.department || 'SOC Operations'}
                        </p>
                      </div>
                      <button 
                        onClick={() => navigate('/settings')}
                        className="px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 self-center md:self-start"
                      >
                        <Edit className="w-4 h-4" />
                        Edit Profile
                      </button>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                       <div className="flex items-center gap-2 text-muted-foreground group/info">
                         <Mail className="w-4 h-4 group-hover/info:text-primary transition-colors" />
                         <span className="text-sm truncate">{user?.email}</span>
                       </div>
                       <div className="flex items-center gap-2 text-muted-foreground group/info">
                         <MapPin className="w-4 h-4 group-hover/info:text-primary transition-colors" />
                         <span className="text-sm">{user?.location || 'Remote'}</span>
                       </div>
                       <div className="flex items-center gap-2 text-muted-foreground group/info">
                         <Calendar className="w-4 h-4 group-hover/info:text-primary transition-colors" />
                         <span className="text-sm">Joined {new Date(user?.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                       </div>
                       <div className="flex items-center gap-2 text-muted-foreground group/info">
                         <Shield className="w-4 h-4 group-hover/info:text-primary transition-colors" />
                         <span className="text-sm capitalize">{user?.role} Access</span>
                       </div>
                    </div>

                    {user?.bio && (
                      <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                        {user.bio}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-black/40 backdrop-blur-md border border-white/5 rounded-2xl p-6 flex items-center gap-5 hover:border-primary/30 transition-all group shadow-lg">
                  <div className={cn("p-4 rounded-xl bg-white/5 transition-colors group-hover:bg-primary/10", stat.color)}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Activity */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white flex items-center gap-3">
                    <Activity className="w-5 h-5 text-primary" />
                    RECENT ACTIVITY
                  </h3>
                  <button className="text-xs font-bold text-primary hover:text-primary/80 tracking-widest uppercase">View History</button>
                </div>

                <div className="space-y-4">
                  {activities.map((activity) => (
                    <div key={activity.id} className="relative group">
                      <div className="absolute -inset-px bg-gradient-to-r from-primary/0 to-primary/10 rounded-xl opacity-0 group-hover:opacity-100 transition duration-300"></div>
                      <div className="relative bg-black/30 border border-white/5 rounded-xl p-4 flex items-center justify-between hover:border-white/10 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center",
                            activity.type === 'incident' ? 'bg-destructive/10 text-destructive' :
                            activity.type === 'alert' ? 'bg-amber-500/10 text-amber-500' :
                            'bg-primary/10 text-primary'
                          )}>
                             {activity.type === 'incident' ? <Shield className="w-5 h-5" /> : 
                              activity.type === 'alert' ? <Activity className="w-5 h-5" /> : 
                              <Clock className="w-5 h-5" />}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-white">{activity.action}</p>
                            <p className="text-xs text-muted-foreground font-mono">{activity.target}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-60 mb-1">{activity.time}</p>
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                            activity.status === 'completed' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-primary/20 text-primary'
                          )}>
                            {activity.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar Info/Badges */}
              <div className="space-y-6">
                 <h3 className="text-xl font-bold text-white flex items-center gap-3">
                    <Award className="w-5 h-5 text-amber-500" />
                    BADGES & SKILLS
                 </h3>
                 
                 <div className="bg-black/30 border border-white/5 rounded-2xl p-6 space-y-6">
                   <div className="space-y-3">
                     <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Technological Proficiency</p>
                     <div className="flex flex-wrap gap-2">
                       {['Intrusion Detection', 'Malware Analysis', 'Network Forensics', 'Cloud Security', 'Python', 'Splunk'].map(skill => (
                         <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-medium hover:border-primary/50 transition-colors cursor-default">
                           {skill}
                         </span>
                       ))}
                     </div>
                   </div>

                   <hr className="border-white/5" />

                   <div className="space-y-3">
                     <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Certification Progress</p>
                     <div className="space-y-4">
                       <div className="space-y-2">
                         <div className="flex justify-between text-xs">
                           <span className="text-white font-medium">CISSP Prep</span>
                           <span className="text-primary font-bold">85%</span>
                         </div>
                         <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                           <div className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{ width: '85%' }}></div>
                         </div>
                       </div>
                       <div className="space-y-2">
                         <div className="flex justify-between text-xs">
                           <span className="text-white font-medium">Cloud Security Arch</span>
                           <span className="text-cyan-500 font-bold">42%</span>
                         </div>
                         <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                           <div className="h-full bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" style={{ width: '42%' }}></div>
                         </div>
                       </div>
                     </div>
                   </div>

                   <div className="pt-2">
                     <button className="w-full py-3 bg-gradient-to-r from-primary/20 to-purple-500/20 hover:from-primary/30 hover:to-purple-500/30 border border-primary/30 rounded-xl text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2">
                       Access Learning Center
                       <ExternalLink className="w-3 h-3" />
                     </button>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
