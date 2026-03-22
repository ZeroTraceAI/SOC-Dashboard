# CVS — Cyber Vigilance System

A production-grade SOC (Security Operations Center) dashboard built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Overview

CVS is a real-time cybersecurity dashboard that provides:
- Live threat monitoring
- Incident management system
- AI-powered playbook recommendations
- Real-time updates via WebSockets
- Analytics dashboards and charts
- Integration-ready architecture

## Tech Stack

### Frontend
- React 18 with Vite
- TailwindCSS for styling
- Recharts for data visualization
- React Router for navigation
- Socket.io-client for real-time updates
- Framer Motion for animations
- Lucide React for icons

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- Socket.IO for WebSocket communication
- RESTful API architecture

## Project Structure

```
├── backend/
│   ├── config/
│   │   ├── config.js          # Environment configuration
│   │   └── db.js             # MongoDB connection
│   ├── models/
│   │   ├── SecurityEvent.js   # Event data model
│   │   ├── Incident.js       # Incident data model
│   │   ├── Playbook.js       # Playbook data model
│   │   └── Integration.js    # Integration data model
│   ├── controllers/
│   │   ├── eventController.js
│   │   ├── incidentController.js
│   │   ├── metricsController.js
│   │   └── playbookController.js
│   ├── routes/
│   │   ├── events.js
│   │   ├── incidents.js
│   │   ├── metrics.js
│   │   └── playbooks.js
│   ├── services/
│   │   └── simulationService.js  # Event generation service
│   ├── server.js              # Main server entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── layout/       # Layout components
    │   │   ├── dashboard/     # Dashboard components
    │   │   └── ui/           # UI components
    │   ├── pages/             # Page components
    │   ├── hooks/             # Custom hooks
    │   ├── services/          # API services
    │   └── utils/             # Utility functions
    ├── package.json
    └── vite.config.js
```

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- MongoDB running locally or a MongoDB Atlas connection string

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/cvs
   REDIS_URL=redis://localhost:6379
   JWT_SECRET=your-secret-key
   FRONTEND_URL=http://localhost:5173
   ```

4. Start the backend server:
   ```bash
   npm start
   # or for development
   npm run dev
   ```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## Features

### Dashboard
- Real-time KPI cards with metrics
- Interactive charts and visualizations
- Live threat detection feed
- WebSocket-based updates

### Threat Map
- Global threat visualization (requires react-leaflet)
- Attack source tracking
- Live attack log

### Alert Center
- Real-time alert feed
- Severity-based filtering
- Acknowledge and investigate actions

### Incident Management
- Create, update, and close incidents
- List and Kanban board views
- SLA tracking
- Timeline and audit trail

### Playbook Engine
- Security playbooks library
- Automated response guides
- MITRE ATT&CK mapping

### Threat Hunting
- KQL query editor interface
- Hunt results visualization
- Saved hunts library

### Analytics
- SOC performance metrics
- MTTD/MTTR trends
- Threat distribution charts
- Automation efficiency metrics

### Integrations Hub
- Connect external security tools
- SIEM integrations
- EDR connections
- Threat intelligence feeds

### Settings
- System configuration
- User management
- Security policies
- API access management

### Compliance
- Framework mapping (NIST, ISO, SOC 2, GDPR, PCI-DSS)
- Audit logs
- Compliance scoring
- Gap analysis

### AI Insights
- Daily threat briefing
- Anomaly narratives
- Predictive risk scoring
- Recommended actions

### Log Explorer
- Real-time log streaming
- Log filtering and search
- Log export functionality

## API Endpoints

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event by ID
- `PUT /api/events/:id` - Update event
- `PATCH /api/events/:id/acknowledge` - Acknowledge event
- `GET /api/events/stats` - Get event statistics

### Incidents
- `GET /api/incidents` - Get all incidents
- `GET /api/incidents/:id` - Get incident by ID
- `POST /api/incidents` - Create incident
- `PUT /api/incidents/:id` - Update incident
- `DELETE /api/incidents/:id` - Delete incident
- `GET /api/incidents/stats` - Get incident statistics

### Metrics
- `GET /api/metrics` - Get all metrics
- `GET /api/metrics/dashboard` - Get dashboard data

### Playbooks
- `GET /api/playbooks` - Get all playbooks
- `GET /api/playbooks/:id` - Get playbook by ID
- `POST /api/playbooks` - Create playbook
- `PUT /api/playbooks/:id` - Update playbook

## WebSocket Events

### Server to Client
- `new_event` - New security event generated
- `metrics_update` - Real-time metrics update

### Client to Server
- `subscribe` - Subscribe to specific rooms

## Development

### Running in Development Mode

Backend:
```bash
cd backend
npm install
npm run dev
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

### Production Build

Frontend:
```bash
cd frontend
npm install
npm run build
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/cvs |
| REDIS_URL | Redis connection string | redis://localhost:6379 |
| JWT_SECRET | JWT signing secret | super-secret-key |
| FRONTEND_URL | Frontend URL for CORS | http://localhost:5173 |

## License

MIT License
