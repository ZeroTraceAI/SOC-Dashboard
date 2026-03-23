# CVS — Cyber Vigilance System

### Enterprise-Grade SOC Dashboard Documentation

---

> **Version:** 1.0.0 | **Status:** Production Ready | **Stack:** MERN (MongoDB, Express.js, React, Node.js)

---

## Table of Contents

1. [Overview](#1-overview)
2. [Architecture](#2-architecture)
3. [Features](#3-features)
4. [Authentication System](#4-authentication-system)
5. [Backend Documentation](#5-backend-documentation)
6. [Frontend Setup](#6-frontend-setup)
7. [API Documentation](#7-api-documentation)
8. [Testing (Postman)](#8-testing-postman)
9. [Splunk Integration](#9-splunk-integration)
10. [Deployment Guide](#10-deployment-guide)
11. [Future Enhancements](#11-future-enhancements)

---

## 1. Overview

**CVS (Cyber Vigilance System)** is a production-grade Security Operations Center (SOC) dashboard built with the MERN stack. It provides real-time cybersecurity monitoring, incident management, and AI-powered threat analysis for enterprise security teams.

### Key Capabilities

- **Real-Time Threat Monitoring** — Live security event feed with WebSocket updates
- **Incident Management** — Full lifecycle incident tracking with SLA monitoring
- **AI-Powered Playbooks** — Automated response recommendations with MITRE ATT&CK mapping
- **Analytics Dashboard** — SOC performance metrics, MTTD/MTTR trends, and threat distribution
- **Splunk Integration** — Receive real-time alerts via webhooks from Splunk Enterprise/Cloud
- **Role-Based Access Control** — Enterprise authentication with Admin, Analyst, and User roles

### Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend** | React 18, Vite, TailwindCSS, Recharts, Socket.io-client, Framer Motion, Lucide React |
| **Backend** | Node.js, Express.js, MongoDB (Mongoose), Socket.IO, JWT |
| **Authentication** | bcryptjs, express-rate-limit, express-validator |
| **Tools** | Postman, MongoDB Atlas, ngrok |

---

## 2. Architecture

### Project Structure

```
SOC-Dashboard/
├── backend/
│   ├── config/
│   │   ├── config.js          # Environment configuration
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Authentication logic
│   │   ├── eventController.js  # Event management
│   │   ├── incidentController.js
│   │   ├── metricsController.js
│   │   ├── playbookController.js
│   │   └── integrationController.js
│   ├── middleware/
│   │   ├── auth.js             # JWT authentication
│   │   └── rateLimiter.js      # Rate limiting
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── SecurityEvent.js    # Event data model
│   │   ├── Incident.js         # Incident data model
│   │   ├── Playbook.js         # Playbook data model
│   │   └── Integration.js     # Integration data model
│   ├── routes/
│   │   ├── auth.js             # Authentication routes
│   │   ├── events.js           # Event routes
│   │   ├── incidents.js        # Incident routes
│   │   ├── metrics.js         # Metrics routes
│   │   ├── playbooks.js        # Playbook routes
│   │   └── integrations.js     # Integration routes
│   ├── services/
│   │   └── simulationService.js
│   ├── utils/
│   │   ├── jwt.js              # JWT utilities
│   │   ├── errorHandler.js     # Error handling
│   │   └── validators.js      # Input validation
│   ├── server.js               # Main entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── layout/         # Layout components
    │   │   ├── dashboard/      # Dashboard widgets
    │   │   └── ui/             # Reusable UI components
    │   ├── pages/              # Page components
    │   ├── hooks/              # Custom React hooks
    │   ├── services/           # API services
    │   └── utils/              # Utility functions
    ├── package.json
    └── vite.config.js
```

### Data Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Splunk    │────▶│   Backend   │────▶│  Frontend   │
│  (Webhook)  │     │  (Express)  │     │   (React)   │
└─────────────┘     └─────────────┘     └─────────────┘
      │                   │                    │
      │                   ▼                    │
      │            ┌─────────────┐              │
      └──────────▶│   MongoDB   │◀─────────────┘
                   └─────────────┘
                         ▲
                         │
                   WebSocket (Socket.IO)
```

---

## 3. Features

### 3.1 Dashboard

- Real-time KPI cards with security metrics
- Interactive charts and visualizations
- Live threat detection feed
- WebSocket-based automatic updates

### 3.2 Threat Map

- Global threat visualization
- Attack source tracking
- Live attack log with geographic data

### 3.3 Alert Center

- Real-time alert feed
- Severity-based filtering (LOW, MEDIUM, HIGH, CRITICAL)
- Acknowledge and investigate actions

### 3.4 Incident Management

- Create, update, and close incidents
- List and Kanban board views
- SLA tracking with timeline
- Audit trail

### 3.5 Playbook Engine

- Security playbooks library
- Automated response guides
- MITRE ATT&CK framework mapping

### 3.6 Threat Hunting

- KQL query editor interface
- Hunt results visualization
- Saved hunts library

### 3.7 Analytics

- SOC performance metrics
- MTTD/MTTR trends
- Threat distribution charts
- Automation efficiency metrics

### 3.8 Integrations Hub

- SIEM integrations (Splunk, etc.)
- EDR connections
- Threat intelligence feeds

### 3.9 Settings & Compliance

- System configuration
- User management
- Security policies
- API access management
- Compliance frameworks (NIST, ISO, SOC 2, GDPR, PCI-DSS)
- Audit logs and compliance scoring

### 3.10 AI Insights

- Daily threat briefing
- Anomaly narratives
- Predictive risk scoring
- Recommended actions

### 3.11 Log Explorer

- Real-time log streaming
- Log filtering and search
- Log export functionality

---

## 4. Authentication System

### 4.1 Overview

Enterprise-grade JWT-based authentication with role-based access control (RBAC), token refresh system, and comprehensive security features.

### 4.2 User Roles

| Role | Description | Permissions |
|------|-------------|-------------|
| **Admin** | System Administrator | Full access to all routes, user management, role assignment |
| **Analyst** | SOC Analyst | View all users, manage incidents and events |
| **User** | Standard User | View own profile, limited incident/event access |

### 4.3 Role Permissions Matrix

| Action | Admin | Analyst | User |
|--------|:-----:|:-------:|:----:|
| View all users | ✓ | ✓ | ✗ |
| Create users | ✓ | ✗ | ✗ |
| Update users | ✓ | ✗ | ✗ |
| Delete users | ✓ | ✗ | ✗ |
| Activate/Deactivate users | ✓ | ✗ | ✗ |
| Update own profile | ✓ | ✓ | ✓ |
| Change own password | ✓ | ✓ | ✓ |

### 4.4 Security Features

#### Password Security

- **bcrypt hashing** with 12 salt rounds
- **Complexity requirements**: minimum 8 characters, at least one uppercase, lowercase, number, and special character
- **Never exposed** in API responses
- **Change tracking** with timestamp

#### Token Security

| Token Type | Expiration | Purpose |
|------------|------------|---------|
| Access Token | 7 days | API authentication |
| Refresh Token | 30 days | Session renewal |

- **Blacklisting**: Tokens invalidated on logout
- **Rotation**: New refresh token on each refresh
- **Validation**: Password change detection

#### Request Security

- **Rate Limiting**: Prevents brute force attacks
- **Input Validation**: Comprehensive with express-validator
- **Body Size Limits**: Maximum 10KB
- **Injection Prevention**: MongoDB operator blocking
- **Secure Cookies**: HttpOnly, SameSite, Secure flags

### 4.5 Rate Limits

| Endpoint | Limit |
|----------|-------|
| `/api/auth/login` | 5 attempts per 15 minutes |
| `/api/auth/register` | 10 attempts per hour |
| General API | 100 requests per 15 minutes |

---

## 5. Backend Documentation

### 5.1 Prerequisites

- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 5.2 Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install
```

### 5.3 Environment Configuration

Create a `.env` file in the backend directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/cvs
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/soc-dashboard

# JWT Configuration
JWT_SECRET=your-strong-jwt-secret-min-256-bits
JWT_REFRESH_SECRET=your-strong-refresh-secret-min-256-bits
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

# CORS
FRONTEND_URL=http://localhost:5173
```

### 5.4 Running the Backend

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

### 5.5 Dependencies Installed

```json
{
  "bcryptjs": "^2.4.3",
  "cookie-parser": "^1.4.6",
  "express-rate-limit": "^7.1.5",
  "express-validator": "^7.0.1",
  "jsonwebtoken": "^9.0.2"
}
```

---

## 6. Frontend Setup

### 6.1 Prerequisites

- Node.js 18+
- npm or yarn

### 6.2 Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

### 6.3 Running the Frontend

```bash
# Development mode
npm run dev

# Production build
npm run build
```

The frontend will run on `http://localhost:5173`

### 6.4 Environment Configuration

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=http://localhost:5000
```

---

## 7. API Documentation

### 7.1 Authentication API

**Base URL:** `http://localhost:5000/api/auth`

#### Authentication Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | Login user | Public |
| POST | `/logout` | Logout user | Protected |
| POST | `/refresh-token` | Refresh access token | Public |

#### Profile Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/me` | Get current user | Protected |
| PUT | `/update-profile` | Update profile | Protected |
| PUT | `/update-password` | Change password | Protected |

#### User Management Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/users` | List all users | Admin/Analyst |
| GET | `/users/:id` | Get user by ID | Admin/Analyst |
| PUT | `/users/:id` | Update user | Admin |
| DELETE | `/users/:id` | Delete user | Admin |
| PUT | `/users/:id/deactivate` | Deactivate user | Admin |
| PUT | `/users/:id/activate` | Activate user | Admin |

### 7.2 Events API

**Base URL:** `http://localhost:5000/api/events`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all events |
| GET | `/:id` | Get event by ID |
| PUT | `/:id` | Update event |
| PATCH | `/:id/acknowledge` | Acknowledge event |
| GET | `/stats` | Get event statistics |

### 7.3 Incidents API

**Base URL:** `http://localhost:5000/api/incidents`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all incidents |
| GET | `/:id` | Get incident by ID |
| POST | `/` | Create incident |
| PUT | `/:id` | Update incident |
| DELETE | `/:id` | Delete incident |
| GET | `/stats` | Get incident statistics |

### 7.4 Metrics API

**Base URL:** `http://localhost:5000/api/metrics`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all metrics |
| GET | `/dashboard` | Get dashboard data |

### 7.5 Playbooks API

**Base URL:** `http://localhost:5000/api/playbooks`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all playbooks |
| GET | `/:id` | Get playbook by ID |
| POST | `/` | Create playbook |
| PUT | `/:id` | Update playbook |

### 7.6 Integrations API

**Base URL:** `http://localhost:5000/api/integrations`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/splunk` | Receive Splunk webhook |
| GET | `/` | List integrations |
| POST | `/` | Create integration |

### 7.7 WebSocket Events

#### Server to Client

| Event | Description |
|-------|-------------|
| `new_event` | New security event generated |
| `metrics_update` | Real-time metrics update |

#### Client to Server

| Event | Description |
|-------|-------------|
| `subscribe` | Subscribe to specific rooms |

### 7.8 Error Response Format

```json
{
  "success": false,
  "error": "Error message here"
}
```

Validation errors:

```json
{
  "success": false,
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    }
  ]
}
```

### 7.9 Environment Variables Reference

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/cvs |
| `JWT_SECRET` | JWT signing secret | (required) |
| `JWT_REFRESH_SECRET` | Refresh token secret | (required) |
| `JWT_EXPIRE` | Access token expiration | 7d |
| `JWT_REFRESH_EXPIRE` | Refresh token expiration | 30d |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:5173 |

---

## 8. Testing (Postman)

### 8.1 Environment Setup

Create a Postman environment with:

| Variable | Initial Value | Description |
|----------|---------------|-------------|
| `baseUrl` | http://localhost:5000/api/auth | API base URL |
| `token` | (empty) | JWT token from login |
| `refreshToken` | (empty) | Refresh token from login |
| `userId` | (empty) | User ID from login |

### 8.2 Quick Test Commands

#### Register Admin User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@soc.com",
    "password": "AdminPass123!",
    "role": "admin"
  }'
```

#### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@soc.com",
    "password": "AdminPass123!"
  }'
```

#### Access Protected Route

```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 8.3 Test Scenarios

#### 1. Basic Authentication Flow

1. Register a new user
2. Login to receive tokens
3. Get current user profile
4. Update profile
5. Update password
6. Logout

#### 2. Token Refresh Flow

1. Login to get tokens
2. Use refresh token to get new access token
3. Verify new token works

#### 3. Admin Operations

1. Login as admin
2. Get all users
3. Create a new analyst user
4. Update user role
5. Deactivate a user
6. Activate a user
7. Delete a user

#### 4. Error Handling

1. Try login with wrong password
2. Try register with existing email
3. Try access protected route without token
4. Try access admin route as regular user
5. Try login after account deactivation

### 8.4 Postman Collection Pre-request Script

```javascript
pm.collectionVariables.set("baseUrl", "http://localhost:5000/api/auth");
```

### 8.5 Login Test Script

```javascript
if (pm.response.code === 200) {
    const response = pm.response.json();
    pm.collectionVariables.set("token", response.token);
    pm.collectionVariables.set("refreshToken", response.refreshToken);
    pm.collectionVariables.set("userId", response.user.id);
}
```

---

## 9. Splunk Integration

### 9.1 Overview

This application integrates with Splunk Enterprise and Splunk Cloud to receive real-time security alerts via webhooks.

### 9.2 Setup Instructions

#### Step 1: Expose Local Server (for cloud Splunk)

If Splunk is hosted in the cloud or on a different network:

```sh
ngrok http 5000
```

This provides a public URL like `https://abcdef.ngrok-free.app`.

If Splunk is on the same local network, use your IP address (e.g., `http://192.168.1.100:5000`).

#### Step 2: Configure Splunk Alert Action

1. In Splunk, go to **Search & Reporting**
2. Run a security detection query:
   ```
   index=security sourcetype=syslog severity=HIGH
   ```
3. Click **Save As > Alert**
4. Configure alert schedule (Real-time or Cron)
5. In **Trigger Actions**, click **+ Add Actions** and select **Webhook**
6. Set the Webhook URL:
   ```
   https://<YOUR_DOMAIN_OR_NGROK_URL>/api/integrations/splunk
   ```
7. Click **Save**

### 9.3 Webhook Payload Mapping

Splunk sends a JSON payload containing event information. The backend processes this data:

- Calculates real-time metrics automatically
- Saves event data securely in MongoDB
- Emits real-time WebSockets (`new_event`) for instant frontend updates

### 9.4 Supported Fields

For richer dashboard visualization, alias these fields in Splunk searches:

| Field | Description | Example |
|-------|-------------|---------|
| `severity` | Event severity | LOW, MEDIUM, HIGH, CRITICAL |
| `src_ip` / `source` | Threat source IP | 192.168.1.100 |
| `dst_ip` / `dest` | Target IP | 10.0.0.50 |
| `attack_type` / `signature` | Attack description | SQL Injection, XSS |
| `country` / `city` | Geographic data | United States, New York |

### 9.5 Real-Time Data Flow

```
Splunk Alert → Webhook → Backend (/api/integrations/splunk)
                                    │
                                    ▼
                            ┌───────────────┐
                            │   MongoDB     │
                            │  (Event saved)│
                            └───────────────┘
                                    │
                                    ▼
                            ┌───────────────┐
                            │  WebSocket    │
                            │  (new_event)  │
                            └───────────────┘
                                    │
                                    ▼
                            ┌───────────────┐
                            │   Frontend    │
                            │  (Live update) │
                            └───────────────┘
```

---

## 10. Deployment Guide

### 10.1 Production Checklist

Before deploying to production:

- [ ] Set `NODE_ENV=production`
- [ ] Generate strong JWT secrets (minimum 256 bits)
- [ ] Configure MongoDB Atlas with SSL
- [ ] Enable HTTPS
- [ ] Set up Redis for token blacklist (recommended)
- [ ] Configure proper CORS origins
- [ ] Set up logging (Morgan, Winston)
- [ ] Configure database backups
- [ ] Enable security headers (Helmet)
- [ ] Set up monitoring (PM2, New Relic)
- [ ] Configure load balancing (if needed)

### 10.2 Security Hardening

- **Passwords**: bcrypt with salt rounds
- **Tokens**: JWT with expiration
- **Rate Limiting**: Prevents brute force
- **Input Validation**: All inputs sanitized
- **CORS**: Configured for specific origins only
- **Cookies**: Secure and HttpOnly flags set
- **Headers**: Security headers with Helmet

### 10.3 Performance Optimization

- **Database Indexes**: Email and role fields indexed
- **Query Optimization**: Selected fields only
- **Connection Pooling**: MongoDB Atlas handles this
- **Rate Limiting**: Protects against abuse
- **Token Expiration**: Short-lived access tokens

### 10.4 Horizontal Scaling

The architecture is stateless (JWT-based), enabling:
- Horizontal scaling with load balancers
- Multiple server instances
- Redis-ready for distributed sessions

---

## 11. Future Enhancements

Consider implementing these features for enhanced functionality:

| Feature | Description | Priority |
|---------|-------------|----------|
| Email Verification | Verify user emails on registration | High |
| Password Reset | Self-service password recovery | High |
| Two-Factor Authentication (2FA) | Additional authentication layer | High |
| OAuth2 Integration | Google, GitHub SSO | Medium |
| Redis Sessions | Distributed session management | Medium |
| API Key Authentication | Service-to-service auth | Medium |
| Audit Logging | Comprehensive activity logging | Medium |
| IP Whitelisting | Restrict access by IP | Low |
| SSO Integration | Single Sign-On support | Low |

---

## Appendix A: Quick Reference

### Start Backend

```bash
cd backend
npm install
npm run dev
```

### Start Frontend

```bash
cd frontend
npm install
npm run dev
```

### Generate JWT Secrets

```bash
openssl rand -base64 32
```

---

## Appendix B: API Response Examples

### Register Response (201)

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "name": "John Doe",
    "email": "john.doe@soc.com",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Login Response (200)

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "name": "John Doe",
    "email": "john.doe@soc.com",
    "role": "user",
    "isActive": true
  }
}
```

---

## License

MIT License

---

**Built with:** Node.js, Express, MongoDB, React, JWT, bcrypt  
**Status:** Production Ready  
**Quality:** Enterprise Grade  
**Documentation:** Complete
