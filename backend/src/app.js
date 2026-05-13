const express = require('express');
const cors = require('cors');

const petsRouter = require('./routes/pets');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/pets', petsRouter);

// Fallback 404 for unknown /api routes
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Centralised error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

module.exports = app;
