import express from 'express';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

// Load environment variables
dotenv.config();

// Warn if JWT_SECRET is missing
if (!process.env.JWT_SECRET) {
  console.warn('⚠️ JWT_SECRET is not set. Using development fallback secret. Set JWT_SECRET in environment for production.');
}

// Note: MongoDB connection will be established via connectDB() which also
// strips surrounding quotes from MONGO_URI if present and provides clearer
// error messages.

// Create Express app
const app = express();
app.use(cors());
app.use(express.json());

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

// Health check endpoint
app.get('/ping', (req, res) => {
  res.send(`✅ Server is alive. JWT_SECRET is ${process.env.JWT_SECRET ? 'set' : 'missing'}`);
});

// Start server only after DB connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    server.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    }).on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use. Try a different port or kill the existing process.`);
        process.exit(1);
      } else {
        console.error('❌ Server error:', err);
        process.exit(1);
      }
    });
  } catch (err) {
    console.error('🚨 Failed to start server due to DB connection error:', err?.message || err);
    process.exit(1);
  }
};

startServer();

// Global error handling
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection:', reason);
});
