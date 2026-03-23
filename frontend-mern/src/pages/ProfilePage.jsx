import { useState, useEffect } from 'react';
import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { 
  User, 
  Mail, 
  MapPin, 
  Phone, 
  Clock, 
  Shield, 
  Edit3, 
  Activity, 
  Briefcase,
  History,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Award
} from 'lucide-react';
import { useAuth } from '../services/AuthContext';
import { cn } from '../utils/utils';

export default function ProfilePage() {
  const { user } = useAuth();
  
  // Mock data for user activity if not available
  const activities = [
    { id: 1, action: 'Modified incident #INC-2451', time: '2 hours ago', type: 'incident' },
    { id: 2, action: 'Updated Splunk integration', time: '5 hours ago', type: 'system' },
    { id: 3, action: 'Closed alert #ALT-8822', time: 'Yesterday', type: 'alert' },
    { id: 4, action: 'Executed Playbook: Phishing Analysis', time: '2 days ago', type: 'playbook' },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-6xl mx-auto space-y-8">
            
            {/* Profile Header Card */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-blue-600/30 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
              <div className="relative flex flex-col md:flex-row items-center gap-8 bg-card/60 backdrop-blur-xl border border-border/50 p-8 rounded-3xl">
                {/* Avatar Section */}
                <div className="relative">
                  <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-5xl font-bold text-white shadow-2xl">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 rounded-full border-4 border-card flex items-center justify-center shadow-lg" title="Status: Online">
                    <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                  </div>
                </div>

                {/* Info Section */}
                <div className="flex-1 text-center md:text-left space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                       <h1 className="text-4xl font-bold tracking-tight">{user?.name || 'Cyber Analyst'}</h1>
                       <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
                         {user?.role || 'Senior Analyst'}
                       </span>
                    </div>
                    <p className="text-muted-foreground max-w-2xl">
                      {user?.bio || 'Dedicated cybersecurity professional focusing on threat hunting and incident response. Experienced in managing enterprise-grade security operations.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-primary" />
                      {user?.email || 'analyst@cvs.security'}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      {user?.location || 'New York, USA'}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      Joined {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </div>
                  </div>
                </div>

                {/* Actions Section */}
                <div className="flex flex-col gap-3">
                  <button className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-bold transition hover:bg-primary/90 active:scale-95 shadow-lg shadow-primary/20">
                     <Edit3 className="w-4 h-4" /> Edit Profile
                  </button>
                  <button className="flex items-center gap-2 bg-muted/50 hover:bg-muted text-foreground px-6 py-2.5 rounded-xl font-bold transition active:scale-95 border border-border/50">
                     <Briefcase className="w-4 h-4" /> View Experience
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Incidents Resolved', value: '1,284', icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                { label: 'Threat Hunting Hours', value: '450+', icon: Activity, color: 'text-primary', bg: 'bg-primary/10' },
                { label: 'Critical Alerts Handled', value: '89', icon: AlertTriangle, color: 'text-destructive', bg: 'bg-destructive/10' },
                { label: 'Certifications', value: '12', icon: Award, color: 'text-amber-500', bg: 'bg-amber-500/10' },
              ].map((stat, idx) => (
                <div key={idx} className="bg-card/40 backdrop-blur-sm border border-border/50 p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={cn("p-3 rounded-xl", stat.bg)}>
                    <stat.icon className={cn("w-6 h-6", stat.color)} />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Activity Feed */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                       <History className="w-5 h-5 text-primary" /> Recent Activity
                    </h3>
                    <button className="text-xs text-primary font-bold hover:underline">View All</button>
                  </div>

                  <div className="space-y-6">
                    {activities.map((item) => (
                      <div key={item.id} className="flex gap-4 group">
                        <div className="relative">
                          <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center z-10 relative">
                            {item.type === 'incident' && <Shield className="w-5 h-5 text-emerald-500" />}
                            {item.type === 'system' && <Activity className="w-5 h-5 text-primary" />}
                            {item.type === 'alert' && <AlertTriangle className="w-5 h-5 text-amber-500" />}
                            {item.type === 'playbook' && <Briefcase className="w-5 h-5 text-purple-500" />}
                          </div>
                          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[1px] h-[calc(100%+24px)] bg-border group-last:hidden" />
                        </div>
                        <div className="flex-1 pb-6 border-b border-border/20 group-last:border-0">
                          <p className="text-sm font-medium text-foreground">{item.action}</p>
                          <span className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3" /> {item.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Skills & Details */}
              <div className="space-y-6">
                <div className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-3xl p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                     <Shield className="w-5 h-5 text-primary" /> Specialist Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {['Packet Analysis', 'Intrusion Detection', 'Reverse Engineering', 'SIEM Management', 'Risk Assessment', 'SOC Operations', 'Cloud Security'].map((skill, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-muted/50 text-xs font-semibold rounded-lg border border-border/50">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-3xl p-6">
                   <h3 className="text-lg font-bold mb-4">Contact Information</h3>
                   <div className="space-y-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Phone</span>
                        <div className="flex items-center gap-2 text-sm">
                           <Phone className="w-4 h-4 text-primary" />
                           {user?.phoneNumber || '+1 (555) 123-4567'}
                        </div>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Office</span>
                        <div className="flex items-center gap-2 text-sm">
                           <MapPin className="w-4 h-4 text-primary" />
                           {user?.location || 'New York HQ - Flash 4'}
                        </div>
                      </div>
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
