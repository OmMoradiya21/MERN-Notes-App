import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';

import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';

dotenv.config();

const __dirname = path.resolve();

// Create Express app
const app = express();

if (process.env.NODE_ENV !== 'production') {
  app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true // Allow requests from this origin
  })); // Enable CORS for all routes
}
// Middleware to parse JSON bodies
app.use(express.json());  // Middleware to parse JSON bodies
app.use(rateLimiter); // Apply rate limiting middleware to all routes

// Routes
app.use('/api/notes', notesRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.use((req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

const PORT = process.env.PORT ;
// Connect to MongoDB
connectDB().then(()=>{
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`URL: http://localhost:${PORT}`);
    
  }); 
});
