const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT;

// Middleware
app.use(cors());
app.use(express.json());
app.use(cors({
  origin: [
    'https://story-weaverr.vercel.app/', // Your live frontend URL
    'http://localhost:4000', // Local development
    'https://story-weaverr.vercel.app/' // Your actual frontend URL
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));



// MongoDB 
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connection established"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err.message));

// Routes
app.use('/api/stories', require('./routes/stories'));

// health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'Server is running!', 
    timestamp: new Date().toISOString() 
  });
});

//  server
app.listen(port, () => {
  console.log(`🚀 StoryWeaver AI Server running on port: ${port}`);
});