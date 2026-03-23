import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './services/AuthContext';
import Home from './pages/Home';
import ThreatMapPage from './pages/ThreatMapPage';
import AlertsPage from './pages/AlertsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

import AnalyticsPage from './pages/AnalyticsPage';
import PlaybooksPage from './pages/PlaybooksPage';
import HuntingPage from './pages/HuntingPage';
import IncidentsPage from './pages/IncidentsPage';
import IntegrationsPage from './pages/IntegrationsPage';
import SettingsPage from './pages/SettingsPage';
import CompliancePage from './pages/CompliancePage';
import AIInsightsPage from './pages/AIInsightsPage';
import LogExplorerPage from './pages/LogExplorerPage';
import ProfilePage from './pages/ProfilePage';
import AccountSettingsPage from './pages/AccountSettingsPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/threat-map" element={<ThreatMapPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/playbooks" element={<PlaybooksPage />} />
          <Route path="/hunting" element={<HuntingPage />} />
          <Route path="/incidents" element={<IncidentsPage />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/compliance" element={<CompliancePage />} />
          <Route path="/ai-insights" element={<AIInsightsPage />} />
          <Route path="/logs" element={<LogExplorerPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/account-settings" element={<AccountSettingsPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
