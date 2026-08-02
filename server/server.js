import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import uploadRoutes from './routes/uploadRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import documentRoutes from './routes/documentRoutes.js';

const app = express();

app.use(cors({ origin: config.clientUrl }));
app.use(express.json());

app.use('/api', uploadRoutes);
app.use('/api', chatRoutes);
app.use('/api', documentRoutes);

app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', message: 'RAG chatbot server is running' });
});

// Multer / validation errors land here
app.use((err, req, res, next) => {
  if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});
