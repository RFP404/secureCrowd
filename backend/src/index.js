const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIO = require('socket.io');

// Load environment variables
dotenv.config();

// Import routes and middleware
const authRoutes = require('./routes/auth');
const alertRoutes = require('./routes/alerts');
const sectionRoutes = require('./routes/sections');
const messageRoutes = require('./routes/messages');
const authMiddleware = require('./middleware/auth');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/alerts', authMiddleware, alertRoutes);
app.use('/api/sections', authMiddleware, sectionRoutes);
app.use('/api/messages', authMiddleware, messageRoutes);

app.get('/', (req, res)=>{
  res.send('Welcome to the Campus Safety App API');
})
// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Server is running' });
});

// Create HTTP server for Socket.io
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true
  }
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Join section room
  socket.on('join_section', (sectionId) => {
    socket.join(`section_${sectionId}`);
    console.log(`User ${socket.id} joined section ${sectionId}`);
  });

  // Handle messages
  socket.on('send_message', (data) => {
    io.to(`section_${data.sectionId}`).emit('receive_message', data);
  });

  // Handle emergency alerts
  socket.on('send_alert', (data) => {
    io.emit('receive_alert', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
});

module.exports = { app, io, server };
