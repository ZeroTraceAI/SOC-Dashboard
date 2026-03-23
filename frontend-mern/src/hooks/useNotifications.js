import { useState, useEffect, useCallback } from 'react';
import socketService from '../services/socketService';

const MAX_NOTIFICATIONS = 50;

const generateMockNotifications = () => [
  {
    id: '1',
    type: 'critical',
    title: 'Critical Security Alert',
    message: 'Multiple failed login attempts detected from unknown IP',
    timestamp: new Date(Date.now() - 60000),
    read: false
  },
  {
    id: '2',
    type: 'warning',
    title: 'Malware Detected',
    message: 'Potential ransomware activity blocked on endpoint WS-ADMIN-04',
    timestamp: new Date(Date.now() - 300000),
    read: false
  },
  {
    id: '3',
    type: 'info',
    title: 'System Update',
    message: 'New threat intelligence definitions installed successfully',
    timestamp: new Date(Date.now() - 600000),
    read: true
  },
  {
    id: '4',
    type: 'success',
    title: 'Incident Resolved',
    message: 'SQL Injection attempt successfully mitigated',
    timestamp: new Date(Date.now() - 1200000),
    read: true
  },
  {
    id: '5',
    type: 'warning',
    title: 'Unusual Network Activity',
    message: 'Abnormal outbound traffic pattern detected from Server-DB-01',
    timestamp: new Date(Date.now() - 1800000),
    read: true
  }
];

export function useNotifications() {
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('notifications');
    return saved ? JSON.parse(saved) : generateMockNotifications();
  });
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
    setUnreadCount(notifications.filter(n => !n.read).length);
  }, [notifications]);

  useEffect(() => {
    const handleNewEvent = (event) => {
      const newNotification = {
        id: Date.now().toString(),
        type: event.severity === 'CRITICAL' ? 'critical' : 
              event.severity === 'HIGH' ? 'warning' : 'info',
        title: `${event.severity} Alert: ${event.attack_type}`,
        message: `Source IP: ${event.src_ip} targeting ${event.dst_ip}`,
        timestamp: new Date(),
        read: false,
        eventData: event
      };
      
      setNotifications(prev => [newNotification, ...prev].slice(0, MAX_NOTIFICATIONS));
    };

    socketService.on('new_event', handleNewEvent);

    return () => {
      socketService.off('new_event', handleNewEvent);
    };
  }, []);

  const markAsRead = useCallback((id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotifications,
    removeNotification
  };
}
