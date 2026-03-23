const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const config = require('./config/config');
const connectDB = require('./config/db');

const eventsRouter = require('./routes/events');
const incidentsRouter = require('./routes/incidents');
const metricsRouter = require('./routes/metrics');
const playbooksRouter = require('./routes/playbooks');
const integrationsRouter = require('./routes/integrations');
const authRouter = require('./routes/auth');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: config.FRONTEND_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
  }
});

app.use(cors({
  origin: config.FRONTEND_URL,
  credentials: true
}));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Cyber Vigilance System (CVS) API',
    status: 'online',
    version: '1.0.0'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.use((req, res, next) => {
  req.io = io;
  next();
});

app.use('/api/events', eventsRouter);
app.use('/api/incidents', incidentsRouter);
app.use('/api/metrics', metricsRouter);
app.use('/api/playbooks', playbooksRouter);
app.use('/api/integrations', integrationsRouter);
app.use('/api/auth', authRouter);

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
  
  socket.on('subscribe', (room) => {
    socket.join(room);
    console.log(`Socket ${socket.id} joined room: ${room}`);
  });
});

const startServer = async () => {
  try {
    await connectDB();
    
    server.listen(config.PORT, () => {
      console.log(`Server running on port ${config.PORT}`);
      console.log(`Socket.IO ready for connections`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = { app, server, io };
