import { useState, useEffect, useCallback, useRef } from 'react';
import { alertsApi, getLastSeenAlertId, setLastSeenAlertId, isNewAlert } from '../services/alertService';

const POLL_INTERVAL = 10000;

export function useSplunkAlertPolling(enabled = true) {
  const [latestAlert, setLatestAlert] = useState(null);
  const [newAlert, setNewAlert] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastChecked, setLastChecked] = useState(null);
  const pollingRef = useRef(null);
  const isMountedRef = useRef(true);

  const fetchAlert = useCallback(async () => {
    if (!enabled) return;
    
    try {
      const response = await alertsApi.getLatest();
      
      if (!isMountedRef.current) return;
      
      if (response.data && response.data.success && response.data.data) {
        const alert = response.data.data;
        
        setLatestAlert(alert);
        setLastChecked(Date.now());
        
        if (isNewAlert(alert)) {
          setNewAlert(alert);
          setLastSeenAlertId(alert.id);
        }
      }
      
      setError(null);
    } catch (err) {
      console.error('[useSplunkAlertPolling] Error fetching alert:', err);
      if (isMountedRef.current) {
        setError(err.message);
      }
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [enabled]);

  const clearNewAlert = useCallback(() => {
    setNewAlert(null);
  }, []);

  const startPolling = useCallback(() => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
    }
    
    fetchAlert();
    
    pollingRef.current = setInterval(fetchAlert, POLL_INTERVAL);
  }, [fetchAlert]);

  const stopPolling = useCallback(() => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    
    if (enabled) {
      startPolling();
    }
    
    return () => {
      isMountedRef.current = false;
      stopPolling();
    };
  }, [enabled, startPolling, stopPolling]);

  return {
    latestAlert,
    newAlert,
    isLoading,
    error,
    lastChecked,
    clearNewAlert,
    refreshAlert: fetchAlert,
    startPolling,
    stopPolling
  };
}
