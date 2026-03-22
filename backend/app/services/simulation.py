import asyncio
import random
from datetime import datetime
import socketio

async def event_generator(sio: socketio.AsyncServer):
    severities = ["LOW", "MEDIUM", "HIGH", "CRITICAL"]
    attack_types = ["Phishing", "DDoS", "SQL Injection", "Brute Force", "Malware", "Ransomware"]
    protocols = ["TCP", "UDP", "ICMP", "HTTP/S", "DNS"]
    
    while True:
        event = {
            "id": f"EVT-{random.randint(100000, 999999)}",
            "timestamp": datetime.now().isoformat(),
            "severity": random.choice(severities),
            "src_ip": f"{random.randint(1, 255)}.{random.randint(1, 255)}.{random.randint(1, 255)}.{random.randint(1, 255)}",
            "dst_ip": f"10.0.0.{random.randint(1, 255)}",
            "attack_type": random.choice(attack_types),
            "protocol": random.choice(protocols),
            "status": "UNACKNOWLEDGED",
            "cve_id": f"CVE-202{random.randint(0, 6)}-{random.randint(1000, 9999)}",
            "mitre_technique": f"T{random.randint(1000, 1999)}"
        }
        await sio.emit('new_event', event)
        
        # Real-time metrics simulation
        metrics = {
            "total_events": random.randint(1000, 5000),
            "active_alerts": random.randint(5, 50),
            "open_incidents": random.randint(2, 20),
            "threats_blocked": random.randint(100, 500),
            "mttd": f"00:{random.randint(0, 59):02}:{random.randint(0, 59):02}",
            "mttr": f"01:{random.randint(0, 59):02}:{random.randint(0, 59):02}",
            "endpoints": random.randint(500, 1000),
            "cves_today": random.randint(5, 20)
        }
        await sio.emit('metrics_update', metrics)
        
        await asyncio.sleep(random.uniform(1, 3))
