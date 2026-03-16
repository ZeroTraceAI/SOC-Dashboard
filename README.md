# CVS — Cyber Vigilance System

Enterprise-Grade SOC Operations Dashboard for real-time threat intelligence, incident response, and security analytics.

## Overview

CVS is a comprehensive, production-ready Security Operations Center (SOC) dashboard designed for Tier-1 to Tier-3 analysts, security engineers, and CISOs. It provides a centralized platform for monitoring, detecting, and responding to cybersecurity threats in real time. With its advanced features, including an AI-powered playbook engine, live threat map, and extensive integrations, CVS empowers security teams to stay ahead of adversaries and protect critical assets.

## Live Demo

[Link to Live Application](http://localhost:3000)

## Key Features

- **Real-Time Threat Map**: Visualize global cyber-attacks as they happen with an interactive world map, complete with attack origins, types, and severity.
- **AI-Powered Playbook Engine**: Leverage machine learning to receive recommended response plans for active threats, tailored to your organization's security posture.
- **Advanced Analytics**: Gain deep insights into your security operations with customizable charts, trend analysis, and performance metrics.
- **Integrations Hub**: Connect seamlessly with your existing security tools, including SIEMs, EDRs, and threat intelligence platforms.
- **Incident Management**: Track and manage the entire lifecycle of security incidents, from detection to resolution, with a built-in ticketing system.
- **Threat Hunting**: Proactively search for hidden threats and vulnerabilities in your environment using advanced query and analysis tools.

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, TailwindCSS, ShadcnUI, Recharts, Leaflet.js
- **Backend**: FastAPI, Python, Socket.IO, PostgreSQL, Redis
- **DevOps**: Docker, Docker Compose, GitHub Actions

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Python (v3.9 or higher)
- Docker (optional, for containerized deployment)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/cvs.git
   cd cvs
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
   pip install -r requirements.txt
   ```

3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start the backend server**:
   ```bash
   cd backend
   venv\Scripts\python run.py  # On Windows
   # or
   python run.py
   ```

2. **Start the frontend development server**:
   ```bash
   cd frontend
   npm run dev
   ```

## Project Structure

```
/backend
  /app
    /api         # API Endpoints
    /core        # Configuration and Security
    /models      # Database Models
    /schemas     # Pydantic Schemas
    /services    # Business Logic & Simulation
    main.py      # FastAPI/Socket.io Application
  run.py         # Entry point
  requirements.txt
/frontend
  /src
    /app         # Next.js Pages
    /components  # React Components
    /hooks       # Custom Hooks
    /lib         # Utilities
    /types       # TypeScript Definitions
  /public
```

## Environment Variables

Create a `.env` file in the `backend` directory and add the following:

```
DATABASE_URL=postgresql://user:password@localhost/cvs
REDIS_URL=redis://localhost:6379
SECRET_KEY=your-secret-key
```

## API Endpoints

- `GET /api/events`: Fetches real-time security events.
- `GET /api/metrics`: Retrieves key performance indicators.
- `POST /api/incidents`: Creates a new security incident.

## Contributing

We welcome contributions from the community. To contribute, please follow these steps:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/your-feature`).
3. Make your changes and commit them (`git commit -m 'Add some feature'`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Open a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
