import express from 'express';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Create Express app
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
const LOCAL_DB_URI = String(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crop_advisory_db');

mongoose.connect(LOCAL_DB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    console.warn('Continuing without DB connection. Some routes may fail until DB is available.');
  });

// Create HTTP server and attach Socket.IO
const server = http.createServer(app);
const io = new IOServer(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

// Expose io to routes/controllers
app.set('io', io);

// Socket.IO connection
io.on('connection', (socket) => {
  console.log('🔌 Socket connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('❌ Socket disconnected:', socket.id);
  });
});

// Routes
import authRoutes from './routes/authRoutes.js';
import cropRoutes from './routes/cropRoutes.js';
import adviceRoutes from './routes/adviceRoutes.js';
import errorHandler from './middleware/errorHandler.js';

app.use('/api/auth', authRoutes);
app.use('/api/crops', cropRoutes);
app.use('/api/advice', adviceRoutes);

// Error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
app.get('/ping', (req, res) => {
  res.send(`✅ Server is alive. JWT_SECRET is ${process.env.JWT_SECRET ? 'set' : 'missing'}`);
});
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection:', reason);
});

