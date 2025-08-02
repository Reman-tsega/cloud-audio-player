import express, { Application } from 'express';
import dotenv from 'dotenv';
import cloudSpeakerRoutes from './routes/cloudSpeakerRoutes';

// Load environment variables
dotenv.config();

const app: Application = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api', cloudSpeakerRoutes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});