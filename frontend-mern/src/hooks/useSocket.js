import { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

export function useSocket() {
  const socketRef = useRef(null);
  const [events, setEvents] = useState([]);
  const [metrics, setMetrics] = useState({});
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling']
    });
    
    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to backend');
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
      console.log('Disconnected from backend');
    });

    socket.on('new_event', (event) => {
      setEvents(prev => [event, ...prev].slice(0, 100));
    });

    socket.on('metrics_update', (newMetrics) => {
      setMetrics(newMetrics);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return { events, metrics, isConnected };
}
