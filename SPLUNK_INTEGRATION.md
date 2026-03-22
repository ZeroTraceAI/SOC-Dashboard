# Splunk Integration Guide

This application is fully integrated with Splunk to receive real-time security alerts and events via Webhooks.

## 1. Expose Your Local Server (Optional for local testing)
If your Splunk instance is hosted in the cloud (or on a different network), you must expose your local Node.js server to the internet using a tool like ngrok.
```sh
ngrok http 5000
```
This will give you a public URL like `https://abcdef.ngrok-free.app`.
If Splunk is on the same local network, you can use your IP address (e.g., `http://192.168.1.100:5000`).

## 2. Configure Splunk Alert Action (Webhook)

1. In your Splunk Enterprise / Splunk Cloud, go to **Search & Reporting**.
2. Run a query that detects security incidents. For example: `index=security sourcetype=syslog severity=HIGH`
3. Click **Save As > Alert**.
4. Configure the alert schedule (e.g., Real-time or Cron schedule).
5. In **Trigger Actions**, click **+ Add Actions** and select **Webhook**.
6. Set the Webhook URL to your backend endpoint:
   `https://<YOUR_DOMAIN_OR_NGROK_URL>/api/integrations/splunk`
7. Click **Save**.

## 3. Webhook Payload Mapping

When Splunk fires the alert, it automatically sends a JSON payload containing information about the events. Our backend (`integrationController.js`) processes this data in real time:
- Calculates real-time metrics automatically.
- Saves the event data securely in MongoDB.
- Emits real-time WebSockets (`new_event`) so the Frontend Dashboard instantly updates without refreshing.

### Expected/Supported Fields 
If possible, alias these fields in your Splunk searches for richer dashboard visualization:
- `severity` - LOW, MEDIUM, HIGH, CRITICAL
- `src_ip` / `source` - Threat source IP
- `dst_ip` / `dest` - Target IP
- `attack_type` / `signature` - Description of the attack
- `country` / `city` - For Threat Map visualization

## Real-Time vs Mock
The simulation data engine has been fully **removed**. This system now relies 100% on actual live data pushed from your security tools (like Splunk)! When an actual incident hits Splunk, it will show up on the SOC Dashboard immediately.
