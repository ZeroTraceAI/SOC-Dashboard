export const playbookMap = {
  'Brute Force': 'brute-force',
  'Phishing': 'phishing',
  'Malware': 'malware',
  'DDoS': 'ddos',
  'Port Scan': 'port-scan',
  'Command Injection': 'command-injection',
  'SQL Injection': 'sql-injection',
  'XSS': 'xss',
  'DNS Tunneling': 'dns-tunneling',
  'Data Exfiltration': 'data-exfiltration',
  'Insider Threat': 'insider-threat',
  'Privilege Escalation': 'privilege-escalation',
  'Unauthorized Access': 'unauthorized-access',
  'Unknown Threat': 'generic-alert'
};

export function getPlaybookSlug(threatType) {
  return playbookMap[threatType] || 'generic-alert';
}
