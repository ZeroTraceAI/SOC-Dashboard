import api from './api';

export const alertsApi = {
  getLatest: () => api.get('/alerts/latest'),
  refreshAlert: () => api.post('/alerts/refresh'),
  getStatus: () => api.get('/alerts/status')
};

let lastSeenAlertId = null;

export function getLastSeenAlertId() {
  return lastSeenAlertId;
}

export function setLastSeenAlertId(alertId) {
  lastSeenAlertId = alertId;
}

export function isNewAlert(alert) {
  if (!alert || !alert.id) return false;
  return alert.id !== lastSeenAlertId;
}
