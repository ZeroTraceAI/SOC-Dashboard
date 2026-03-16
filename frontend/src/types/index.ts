export interface SecurityEvent {
  id: string;
  timestamp: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  src_ip: string;
  dst_ip: string;
  attack_type: string;
  protocol: string;
  status: string;
  cve_id?: string;
  mitre_technique?: string;
}

export interface SecurityMetrics {
  total_events: number;
  active_alerts: number;
  open_incidents: number;
  threats_blocked: number;
  mttd: string;
  mttr: string;
  endpoints: number;
  cves_today: number;
}
