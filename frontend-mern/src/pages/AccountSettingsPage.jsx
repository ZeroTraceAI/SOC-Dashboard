import { useState, useEffect } from 'react';
import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { 
  User, 
  Settings, 
  Lock, 
  Bell, 
  Shield, 
  Mail, 
  Save, 
  RefreshCw, 
  UserX,
  Eye,
  EyeOff,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../services/AuthContext';
import axios from 'axios';
import { cn } from '../utils/utils';

export default function AccountSettingsPage() {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Profile data state
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
    location: user?.location || '',
    phoneNumber: user?.phoneNumber || '',
  });

  // Password data state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Preference data state
  const [preferences, setPreferences] = useState({
    theme: user?.preferences?.theme || 'dark',
    emailNotifications: user?.preferences?.notifications?.email ?? true,
    pushNotifications: user?.preferences?.notifications?.push ?? true,
    criticalOnly: user?.preferences?.notifications?.criticalOnly ?? false,
  });

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const response = await axios.put('http://localhost:5000/api/auth/update-profile', 
        { ...profileData, preferences: { theme: preferences.theme, notifications: { email: preferences.emailNotifications, push: preferences.pushNotifications, criticalOnly: preferences.criticalOnly } } },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      
      updateUser(response.data.user);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      await axios.put('http://localhost:5000/api/auth/update-password', 
        { currentPassword: passwordData.currentPassword, newPassword: passwordData.newPassword },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      
      setSuccess('Password updated successfully!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update password');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile Settings', icon: User },
    { id: 'security', label: 'Security & Password', icon: Lock },
    { id: 'notifications', label: 'Notification Preferences', icon: Bell },
    { id: 'advanced', label: 'Advanced Options', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-400 to-white bg-clip-text text-transparent mb-8">
               ACCOUNT SETTINGS
            </h1>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Tab Navigation */}
              <div className="w-full lg:w-64 space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200",
                      activeTab === tab.id 
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-[1.02]" 
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Form Content */}
              <div className="flex-1 bg-card/40 backdrop-blur-sm border border-border/50 rounded-3xl p-8 min-h-[500px]">
                {error && (
                  <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-xl flex items-center gap-3 animate-in fade-in duration-300">
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}
                {success && (
                  <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3 animate-in fade-in duration-300">
                    <Shield className="w-5 h-5 text-emerald-500" />
                    <p className="text-sm text-emerald-500">{success}</p>
                  </div>
                )}

                {activeTab === 'profile' && (
                  <form onSubmit={handleProfileUpdate} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Full Name</label>
                        <input
                          type="text"
                          value={profileData.name}
                          onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary/50 text-foreground transition-all duration-200"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Email Address</label>
                        <input
                          type="email"
                          value={profileData.email}
                          disabled
                          className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-muted-foreground cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Bio</label>
                      <textarea
                        rows="3"
                        value={profileData.bio}
                        placeholder="Tell us about yourself..."
                        onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary/50 text-foreground transition-all duration-200 resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Location</label>
                        <input
                          type="text"
                          value={profileData.location}
                          onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary/50 text-foreground transition-all duration-200"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Phone Number</label>
                        <input
                          type="text"
                          value={profileData.phoneNumber}
                          onChange={(e) => setProfileData({ ...profileData, phoneNumber: e.target.value })}
                          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary/50 text-foreground transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div className="pt-6 border-t border-border/50 flex justify-end">
                      <button
                        type="submit"
                        disabled={loading}
                        className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-bold transition-all duration-200 hover:bg-primary/90 active:scale-95 flex items-center gap-2 shadow-lg shadow-primary/20"
                      >
                        {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        SAVE PROFILE
                      </button>
                    </div>
                  </form>
                )}

                {activeTab === 'security' && (
                  <form onSubmit={handlePasswordUpdate} className="space-y-6">
                    <div className="p-4 bg-primary/10 border border-primary/20 rounded-2xl flex items-center gap-4 mb-6">
                       <Shield className="w-8 h-8 text-primary" />
                       <div>
                         <p className="text-sm font-bold">Secure Your Account</p>
                         <p className="text-xs text-muted-foreground">Change your password regularly to keep your account safe.</p>
                       </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Current Password</label>
                      <div className="relative">
                        <input
                          type={showCurrentPassword ? "text" : "password"}
                          value={passwordData.currentPassword}
                          onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary/50 text-foreground transition-all duration-200"
                        />
                        <button 
                          type="button" 
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                           {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">New Password</label>
                        <div className="relative">
                          <input
                            type={showNewPassword ? "text" : "password"}
                            value={passwordData.newPassword}
                            onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                            className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary/50 text-foreground transition-all duration-200"
                          />
                          <button 
                            type="button" 
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                          >
                             {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Confirm New Password</label>
                        <input
                          type="password"
                          value={passwordData.confirmPassword}
                          onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary/50 text-foreground transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div className="pt-6 border-t border-border/50 flex justify-end">
                      <button
                        type="submit"
                        disabled={loading}
                        className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-bold transition-all duration-200 hover:bg-primary/90 active:scale-95 flex items-center gap-2 shadow-lg shadow-primary/20"
                      >
                        {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                        CHANGE PASSWORD
                      </button>
                    </div>
                  </form>
                )}

                {activeTab === 'notifications' && (
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <h4 className="text-sm font-bold flex items-center gap-2">
                         <Mail className="w-4 h-4 text-primary" /> Email Notifications
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl hover:bg-muted/50 transition-colors">
                           <div>
                             <p className="text-sm font-semibold">Security Alerts</p>
                             <p className="text-xs text-muted-foreground">Get notified about new critical incidents.</p>
                           </div>
                           <button 
                             onClick={() => setPreferences({ ...preferences, emailNotifications: !preferences.emailNotifications })}
                             className={cn(
                               "w-12 h-6 rounded-full transition-all duration-300 relative",
                               preferences.emailNotifications ? "bg-primary" : "bg-muted"
                             )}
                           >
                             <div className={cn("absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300", preferences.emailNotifications ? "left-7" : "left-1")} />
                           </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-sm font-bold flex items-center gap-2">
                         <Bell className="w-4 h-4 text-primary" /> Push Notifications
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl hover:bg-muted/50 transition-colors">
                           <div>
                             <p className="text-sm font-semibold">Real-time Dashboard Alerts</p>
                             <p className="text-xs text-muted-foreground">Instant notifications for high severity events.</p>
                           </div>
                           <button 
                             onClick={() => setPreferences({ ...preferences, pushNotifications: !preferences.pushNotifications })}
                             className={cn(
                               "w-12 h-6 rounded-full transition-all duration-300 relative",
                               preferences.pushNotifications ? "bg-primary" : "bg-muted"
                             )}
                           >
                             <div className={cn("absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300", preferences.pushNotifications ? "left-7" : "left-1")} />
                           </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'advanced' && (
                  <div className="space-y-8">
                    <div className="p-6 border border-destructive/20 bg-destructive/5 rounded-3xl space-y-4">
                       <div className="flex items-center gap-3 text-destructive">
                          <UserX className="w-6 h-6" />
                          <h4 className="text-lg font-bold">Close Account</h4>
                       </div>
                       <p className="text-sm text-muted-foreground">
                         Request to delete your account. This action is permanent and cannot be undone. All your session data and preferences will be cleared.
                       </p>
                       <button className="px-6 py-2.5 bg-destructive/10 text-destructive border border-destructive/20 rounded-xl font-bold hover:bg-destructive hover:text-white transition-all duration-200">
                         DEACTIVATE ACCOUNT
                       </button>
                    </div>

                    <div className="p-6 border border-primary/20 bg-primary/5 rounded-3xl flex items-center justify-between group">
                       <div className="space-y-1">
                          <h4 className="text-lg font-bold">Export Logs</h4>
                          <p className="text-xs text-muted-foreground">Download all your activity logs in JSON format for external audit.</p>
                       </div>
                       <button className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-white transition-all duration-300">
                          <ArrowRight className="w-6 h-6" />
                       </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
