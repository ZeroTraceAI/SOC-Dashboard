"use client";

import { useEffect, useState, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { SecurityEvent, SecurityMetrics } from "@/types";

const SOCKET_URL = "http://localhost:8000";

export function useSocket() {
  const socketRef = useRef<Socket | null>(null);
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [metrics, setMetrics] = useState<Partial<SecurityMetrics>>({});
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const socketInstance = io(SOCKET_URL);
    socketRef.current = socketInstance;

    socketInstance.on("connect", () => {
      setTimeout(() => setIsConnected(true), 0);
      console.log("Connected to backend");
    });

    socketInstance.on("disconnect", () => {
      setTimeout(() => setIsConnected(false), 0);
      console.log("Disconnected from backend");
    });

    socketInstance.on("new_event", (event: SecurityEvent) => {
      setEvents((prev) => [event, ...prev].slice(0, 100));
    });

    socketInstance.on("metrics_update", (newMetrics: SecurityMetrics) => {
      setMetrics(newMetrics);
    });

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  return { events, metrics, isConnected };
}
