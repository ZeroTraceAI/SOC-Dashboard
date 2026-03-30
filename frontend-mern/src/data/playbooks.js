export const playbooks = {
  'brute-force': {
    id: 'brute-force',
    title: 'Brute Force Attack Response',
    description: 'Response procedure for brute force and credential stuffing attacks',
    content: `A brute force attack occurs when an attacker attempts to gain unauthorized access by systematically trying all possible combinations of passwords or encryption keys. This playbook outlines the immediate response steps to mitigate such attacks.`,
    steps: [
      {
        id: 1,
        title: 'Identify and Block Attacking IP',
        description: 'Immediately block the source IP address at the firewall or WAF level.',
        status: 'pending',
        critical: true
      },
      {
        id: 2,
        title: 'Review Authentication Logs',
        description: 'Analyze authentication logs to determine the scope of the attack and identify affected accounts.',
        status: 'pending'
      },
      {
        id: 3,
        title: 'Reset Compromised Credentials',
        description: 'Force password reset for any accounts that show successful login attempts from the attacking IP.',
        status: 'pending',
        critical: true
      },
      {
        id: 4,
        title: 'Enable Enhanced Monitoring',
        description: 'Enable enhanced logging and monitoring for the targeted accounts and IP ranges.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Implement Rate Limiting',
        description: 'Configure or verify rate limiting on authentication endpoints to prevent future attempts.',
        status: 'pending'
      },
      {
        id: 6,
        title: 'Review and Update Policies',
        description: 'Review account lockout policies and consider implementing MFA if not already enabled.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Implement Multi-Factor Authentication (MFA) for all user accounts',
      'Deploy IP reputation filtering at the network perimeter',
      'Consider implementing CAPTCHA for login pages',
      'Regularly audit and rotate administrative credentials',
      'Deploy intrusion detection/prevention systems'
    ]
  },

  'phishing': {
    id: 'phishing',
    title: 'Phishing Attack Response',
    description: 'Response procedure for phishing email and social engineering attacks',
    content: `Phishing attacks use deceptive emails, messages, or websites to trick users into revealing sensitive information or installing malware. This playbook provides a structured response to phishing incidents.`,
    steps: [
      {
        id: 1,
        title: 'Isolate Affected Systems',
        description: 'Immediately disconnect any compromised systems from the network to prevent lateral movement.',
        status: 'pending',
        critical: true
      },
      {
        id: 2,
        title: 'Identify Scope of Compromise',
        description: 'Determine which users received the phishing email and who may have clicked malicious links.',
        status: 'pending'
      },
      {
        id: 3,
        title: 'Block Malicious Domains/URLs',
        description: 'Add identified malicious URLs and domains to blocklists across security infrastructure.',
        status: 'pending',
        critical: true
      },
      {
        id: 4,
        title: 'Collect Evidence',
        description: 'Preserve email headers, attachments, and any downloaded files for forensic analysis.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Notify Affected Users',
        description: 'Send security awareness notification to all potentially affected users with instructions.',
        status: 'pending'
      },
      {
        id: 6,
        title: 'Scan for Malware',
        description: 'Run comprehensive malware scans on all potentially affected endpoints.',
        status: 'pending',
        critical: true
      },
      {
        id: 7,
        title: 'Reset Credentials',
        description: 'Force password reset for users who may have entered credentials on phishing sites.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Deploy email filtering and anti-phishing solutions',
      'Implement DMARC, SPF, and DKIM email authentication',
      'Conduct regular phishing awareness training for all employees',
      'Deploy endpoint detection and response (EDR) solutions',
      'Implement URL sandboxing for email links'
    ]
  },

  'malware': {
    id: 'malware',
    title: 'Malware Detection Response',
    description: 'Response procedure for malware infections and C2 beaconing',
    content: `Malware infections can range from simple commodity malware to sophisticated advanced persistent threats. This playbook covers the response to confirmed malware detections, especially beaconing behavior indicating command and control communication.`,
    steps: [
      {
        id: 1,
        title: 'Isolate Infected Host',
        description: 'Immediately isolate the infected system from the network to prevent lateral movement and C2 communication.',
        status: 'pending',
        critical: true
      },
      {
        id: 2,
        title: 'Identify Malware Family',
        description: 'Analyze the malware sample to identify the family, capabilities, and potential impact.',
        status: 'pending'
      },
      {
        id: 3,
        title: 'Block C2 Communications',
        description: 'Block all identified command and control domain names and IP addresses at the firewall.',
        status: 'pending',
        critical: true
      },
      {
        id: 4,
        title: 'Collect Forensic Image',
        description: 'Create a forensic image of the infected system before any remediation attempts.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Scan Network for Spread',
        description: 'Scan the network for signs of lateral movement and additional infected systems.',
        status: 'pending'
      },
      {
        id: 6,
        title: 'Remediate Infected System',
        description: 'Clean or rebuild the infected system based on the severity of the infection.',
        status: 'pending'
      },
      {
        id: 7,
        title: 'Review Endpoint Security',
        description: 'Verify endpoint protection is functioning properly and update signatures.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Deploy next-generation antivirus with behavioral detection',
      'Implement network segmentation to limit lateral movement',
      'Deploy EDR solutions with threat hunting capabilities',
      'Maintain regular backups and test restoration procedures',
      'Implement application whitelisting on critical systems'
    ]
  },

  'ddos': {
    id: 'ddos',
    title: 'DDoS Attack Response',
    description: 'Response procedure for distributed denial of service attacks',
    content: `DDoS attacks attempt to overwhelm systems with traffic, making services unavailable to legitimate users. This playbook provides a structured response to volumetric and application-layer DDoS attacks.`,
    steps: [
      {
        id: 1,
        title: 'Confirm DDoS Attack',
        description: 'Verify the traffic pattern represents a genuine DDoS attack vs. legitimate traffic spike.',
        status: 'pending'
      },
      {
        id: 2,
        title: 'Activate DDoS Protection',
        description: 'If available, activate cloud DDoS protection services (AWS Shield, CloudFlare, etc.).',
        status: 'pending',
        critical: true
      },
      {
        id: 3,
        title: 'Scale Infrastructure',
        description: 'Scale up available bandwidth or use CDN to absorb malicious traffic.',
        status: 'pending'
      },
      {
        id: 4,
        title: 'Block Attack Traffic',
        description: 'Implement rate limiting and traffic filtering at edge firewalls or DDoS mitigation devices.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Monitor and Adjust',
        description: 'Continuously monitor traffic patterns and adjust mitigation rules as needed.',
        status: 'pending'
      },
      {
        id: 6,
        title: 'Communicate with Stakeholders',
        description: 'Notify affected parties and management about the incident and expected resolution time.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Implement DDoS protection services (CloudFlare, AWS Shield, Akamai)',
      'Configure rate limiting on web applications and APIs',
      'Maintain relationships with upstream ISPs for traffic scrubbing',
      'Design for redundancy and automatic scaling',
      'Regularly test DDoS response procedures'
    ]
  },

  'port-scan': {
    id: 'port-scan',
    title: 'Port Scan Detection Response',
    description: 'Response procedure for reconnaissance and port scanning activities',
    content: `Port scanning is often the first phase of an attack, used to identify open services and potential vulnerabilities. This playbook addresses detected port scanning activity.`,
    steps: [
      {
        id: 1,
        title: 'Verify Scanning Activity',
        description: 'Confirm the scanning activity is intentional reconnaissance and not authorized vulnerability scanning.',
        status: 'pending'
      },
      {
        id: 2,
        title: 'Identify Scanned Services',
        description: 'Document which ports and services were targeted during the scan.',
        status: 'pending'
      },
      {
        id: 3,
        title: 'Block Source IP',
        description: 'Implement temporary blocks on the source IP addresses performing the scan.',
        status: 'pending'
      },
      {
        id: 4,
        title: 'Review Exposed Services',
        description: 'Audit the scanned services to ensure they are properly secured and necessary.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Enhance Monitoring',
        description: 'Increase monitoring and alerting on the scanned target systems.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Deploy intrusion detection/prevention systems',
      'Implement network segmentation to limit exposure of sensitive services',
      'Configure firewall rules to reject unexpected connection attempts',
      'Deploy honeypots to detect and analyze reconnaissance activity',
      'Regular vulnerability scanning to identify exposed services'
    ]
  },

  'command-injection': {
    id: 'command-injection',
    title: 'Command Injection Response',
    description: 'Response procedure for command injection and code execution attacks',
    content: `Command injection attacks exploit vulnerable applications to execute arbitrary commands on the host system. This is a critical vulnerability that requires immediate response.`,
    steps: [
      {
        id: 1,
        title: 'Block Attacking IP',
        description: 'Immediately block the source IP at the firewall or WAF level.',
        status: 'pending',
        critical: true
      },
      {
        id: 2,
        title: 'Isolate Affected System',
        description: 'Consider isolating the compromised application server from the network.',
        status: 'pending',
        critical: true
      },
      {
        id: 3,
        title: 'Identify Vulnerable Code',
        description: 'Locate and analyze the vulnerable code that allowed command injection.',
        status: 'pending'
      },
      {
        id: 4,
        title: 'Review System Compromise',
        description: 'Check if the attacker successfully executed commands and what was accessed.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Apply Emergency Patch',
        description: 'Deploy immediate fix for the command injection vulnerability.',
        status: 'pending',
        critical: true
      },
      {
        id: 6,
        title: 'Reset Credentials',
        description: 'Reset all credentials that may have been exposed or used by the attacker.',
        status: 'pending'
      },
      {
        id: 7,
        title: 'Audit for Lateral Movement',
        description: 'Investigate if the attacker moved laterally to other systems.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Implement input validation and sanitization on all user inputs',
      'Use parameterized queries and prepared statements',
      'Apply principle of least privilege to application service accounts',
      'Regular code reviews and static analysis testing',
      'Deploy web application firewall (WAF)'
    ]
  },

  'sql-injection': {
    id: 'sql-injection',
    title: 'SQL Injection Response',
    description: 'Response procedure for SQL injection attacks',
    content: `SQL injection attacks exploit vulnerabilities in database queries to execute malicious SQL statements. This can lead to data theft, data destruction, or complete system compromise.`,
    steps: [
      {
        id: 1,
        title: 'Block Attacking IP',
        description: 'Immediately block the source IP at the WAF or firewall level.',
        status: 'pending',
        critical: true
      },
      {
        id: 2,
        title: 'Preserve Database Logs',
        description: 'Immediately backup and preserve database audit logs for forensic analysis.',
        status: 'pending'
      },
      {
        id: 3,
        title: 'Identify Injection Point',
        description: 'Locate the vulnerable input field that allowed the SQL injection.',
        status: 'pending'
      },
      {
        id: 4,
        title: 'Check for Data Breach',
        description: 'Query database logs to determine if any unauthorized data access or exfiltration occurred.',
        status: 'pending',
        critical: true
      },
      {
        id: 5,
        title: 'Apply Emergency Fix',
        description: 'Deploy parameterized queries or input validation to fix the vulnerability.',
        status: 'pending',
        critical: true
      },
      {
        id: 6,
        title: 'Reset Application Credentials',
        description: 'Reset database credentials and application service accounts.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Use parameterized queries and prepared statements exclusively',
      'Implement input validation and whitelist filtering',
      'Apply least privilege to database accounts',
      'Deploy web application firewall (WAF)',
      'Conduct regular penetration testing and code reviews'
    ]
  },

  'xss': {
    id: 'xss',
    title: 'Cross-Site Scripting (XSS) Response',
    description: 'Response procedure for XSS attacks',
    content: `Cross-site scripting (XSS) attacks inject malicious scripts into web pages viewed by other users. This can lead to session hijacking, defacement, or redirection to malicious sites.`,
    steps: [
      {
        id: 1,
        title: 'Identify XSS Vector',
        description: 'Determine which input field or application endpoint is vulnerable to XSS.',
        status: 'pending'
      },
      {
        id: 2,
        title: 'Block Malicious Payloads',
        description: 'Configure WAF to block known XSS attack patterns.',
        status: 'pending'
      },
      {
        id: 3,
        title: 'Assess Impact',
        description: 'Determine if any users were affected by the XSS vulnerability.',
        status: 'pending'
      },
      {
        id: 4,
        title: 'Force Session Reset',
        description: 'Consider forcing password reset for affected users.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Apply Input Encoding',
        description: 'Fix the vulnerable code to properly encode output and implement Content Security Policy.',
        status: 'pending',
        critical: true
      }
    ],
    recommendations: [
      'Implement output encoding for all user-generated content',
      'Deploy Content Security Policy (CSP) headers',
      'Use modern frameworks with built-in XSS protection',
      'Deploy WAF with XSS detection rules',
      'Conduct regular security testing for XSS vulnerabilities'
    ]
  },

  'dns-tunneling': {
    id: 'dns-tunneling',
    title: 'DNS Tunneling Response',
    description: 'Response procedure for DNS tunneling and exfiltration',
    content: `DNS tunneling exploits the DNS protocol to tunnel data out of a network, often used for data exfiltration or establishing command and control channels. This is a serious indicator of compromise.`,
    steps: [
      {
        id: 1,
        title: 'Block DNS Tunnel Domains',
        description: 'Immediately block identified DNS tunneling domains at the DNS server or firewall.',
        status: 'pending',
        critical: true
      },
      {
        id: 2,
        title: 'Isolate Affected Host',
        description: 'Isolate the compromised system from the network.',
        status: 'pending',
        critical: true
      },
      {
        id: 3,
        title: 'Identify Tunnel Usage',
        description: 'Analyze DNS logs to determine the scope and volume of data potentially exfiltrated.',
        status: 'pending'
      },
      {
        id: 4,
        title: 'Check for Malware',
        description: 'Investigate if the host is infected with DNS tunneling malware.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Enhance DNS Monitoring',
        description: 'Implement DNS security solutions to detect future tunneling attempts.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Deploy DNS security solutions (Cisco Umbrella, Palo Alto DNS Security)',
      'Implement DNS logging and monitoring',
      'Block all DNS requests except through approved resolvers',
      'Use DNS-over-HTTPS (DoH) for internal resolution',
      'Deploy network intrusion detection with DNS analysis'
    ]
  },

  'data-exfiltration': {
    id: 'data-exfiltration',
    title: 'Data Exfiltration Response',
    description: 'Response procedure for data exfiltration incidents',
    content: `Data exfiltration refers to the unauthorized transfer of data from an organization. This can occur through various channels including network transfers, removable media, or cloud storage.`,
    steps: [
      {
        id: 1,
        title: 'Confirm Exfiltration',
        description: 'Verify that data has actually been transferred out of the organization.',
        status: 'pending',
        critical: true
      },
      {
        id: 2,
        title: 'Identify Data Scope',
        description: 'Determine what data was exfiltrated, including sensitivity level and volume.',
        status: 'pending',
        critical: true
      },
      {
        id: 3,
        title: 'Block Exfiltration Channel',
        description: 'Immediately block the method used for data exfiltration (IP, domain, etc.).',
        status: 'pending',
        critical: true
      },
      {
        id: 4,
        title: 'Identify Source',
        description: 'Determine which system or user account was the source of the exfiltration.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Preserve Evidence',
        description: 'Collect forensic evidence including logs, network captures, and system images.',
        status: 'pending'
      },
      {
        id: 6,
        title: 'Contain Threat',
        description: 'Isolate compromised systems and reset credentials.',
        status: 'pending'
      },
      {
        id: 7,
        title: 'Notify Legal/Management',
        description: 'Escalate to management and legal teams for breach notification requirements.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Implement Data Loss Prevention (DLP) solutions',
      'Deploy endpoint security with data detection capabilities',
      'Encrypt sensitive data at rest and in transit',
      'Implement network segmentation for sensitive data',
      'Regularly audit access controls and data transfers'
    ]
  },

  'insider-threat': {
    id: 'insider-threat',
    title: 'Insider Threat Response',
    description: 'Response procedure for insider threat detection',
    content: `Insider threats originate from within the organization - employees, contractors, or partners with authorized access. These threats can be malicious or unintentional and require careful handling.`,
    steps: [
      {
        id: 1,
        title: 'Verify Alert',
        description: 'Confirm the activity represents genuine insider threat behavior vs. legitimate work.',
        status: 'pending'
      },
      {
        id: 2,
        title: 'Document Observations',
        description: 'Carefully document all observed suspicious activities without alerting the subject.',
        status: 'pending'
      },
      {
        id: 3,
        title: 'Engage HR/Legal',
        description: 'Coordinate with HR and legal departments as appropriate for insider threat cases.',
        status: 'pending'
      },
      {
        id: 4,
        title: 'Implement Monitoring',
        description: 'Increase monitoring on the identified user account while preserving evidence.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Limit Access',
        description: 'Temporarily restrict access to sensitive resources based on investigation needs.',
        status: 'pending'
      },
      {
        id: 6,
        title: 'Preserve Evidence',
        description: 'Ensure all relevant logs and data are preserved for potential legal proceedings.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Implement User and Entity Behavior Analytics (UEBA)',
      'Deploy least privilege access controls',
      'Maintain comprehensive audit logs',
      'Establish clear acceptable use policies',
      'Conduct regular security awareness training'
    ]
  },

  'privilege-escalation': {
    id: 'privilege-escalation',
    title: 'Privilege Escalation Response',
    description: 'Response procedure for privilege escalation attempts',
    content: `Privilege escalation occurs when an attacker gains elevated access to resources that are normally protected from them. This can be horizontal (same level, different user) or vertical (higher privileges).`,
    steps: [
      {
        id: 1,
        title: 'Identify Escalation Vector',
        description: 'Determine how the attacker gained elevated privileges (vulnerability, misconfiguration, stolen credentials).',
        status: 'pending'
      },
      {
        id: 2,
        title: 'Block Attacking Account/IP',
        description: 'Immediately disable compromised accounts and block attacker IP addresses.',
        status: 'pending',
        critical: true
      },
      {
        id: 3,
        title: 'Assess Privileged Access',
        description: 'Review what the attacker accessed with the escalated privileges.',
        status: 'pending',
        critical: true
      },
      {
        id: 4,
        title: 'Revoke Escalated Sessions',
        description: 'Terminate all active sessions that may have been hijacked.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Patch Vulnerability',
        description: 'Fix the vulnerability or misconfiguration that allowed privilege escalation.',
        status: 'pending',
        critical: true
      },
      {
        id: 6,
        title: 'Audit Privileged Accounts',
        description: 'Review all privileged accounts and remove unnecessary elevated access.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Implement least privilege access model',
      'Use separate admin workstations for privileged tasks',
      'Deploy privileged access management (PAM) solutions',
      'Implement just-in-time (JIT) administrative access',
      'Regularly audit and rotate privileged credentials'
    ]
  },

  'unauthorized-access': {
    id: 'unauthorized-access',
    title: 'Unauthorized Access Response',
    description: 'Response procedure for unauthorized access attempts',
    content: `Unauthorized access occurs when someone attempts to access systems or data without proper authorization. This is often a precursor to more serious attacks.`,
    steps: [
      {
        id: 1,
        title: 'Block Unauthorized Access',
        description: 'Immediately block the unauthorized user account or IP address.',
        status: 'pending',
        critical: true
      },
      {
        id: 2,
        title: 'Assess Access Scope',
        description: 'Determine what systems or data the unauthorized user was able to access.',
        status: 'pending'
      },
      {
        id: 3,
        title: 'Reset Credentials',
        description: 'Force password reset for any potentially compromised accounts.',
        status: 'pending',
        critical: true
      },
      {
        id: 4,
        title: 'Review Access Logs',
        description: 'Analyze logs to understand the full scope and duration of unauthorized access.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Enhance Monitoring',
        description: 'Increase monitoring on affected systems and user accounts.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Implement strong authentication mechanisms',
      'Deploy multi-factor authentication',
      'Maintain comprehensive access logging',
      'Implement network segmentation',
      'Regularly review and audit access permissions'
    ]
  },

  'generic-alert': {
    id: 'generic-alert',
    title: 'Generic Security Alert Response',
    description: 'Standard response procedure for unclassified security alerts',
    content: `This is a generic response playbook for security alerts that do not match specific threat categories. Follow these general steps while investigating the specific nature of the alert.`,
    steps: [
      {
        id: 1,
        title: 'Validate Alert',
        description: 'Confirm the alert represents genuine security activity vs. false positive.',
        status: 'pending'
      },
      {
        id: 2,
        title: 'Gather Initial Information',
        description: 'Collect basic information about the alert including source, target, and timestamp.',
        status: 'pending'
      },
      {
        id: 3,
        title: 'Contain if Confirmed',
        description: 'If the threat is confirmed, immediately begin containment procedures.',
        status: 'pending',
        critical: true
      },
      {
        id: 4,
        title: 'Analyze Scope',
        description: 'Determine the scope and impact of the security event.',
        status: 'pending'
      },
      {
        id: 5,
        title: 'Remediate',
        description: 'Apply appropriate remediation based on the nature of the threat.',
        status: 'pending'
      },
      {
        id: 6,
        title: 'Document and Learn',
        description: 'Document the incident and update detection rules to improve future detection.',
        status: 'pending'
      }
    ],
    recommendations: [
      'Regularly tune and refine detection rules to reduce false positives',
      'Maintain updated threat intelligence feeds',
      'Conduct regular security training for analysts',
      'Implement automation for routine response tasks',
      'Perform post-incident reviews to improve procedures'
    ]
  }
};

export function getPlaybook(slug) {
  return playbooks[slug] || playbooks['generic-alert'];
}
