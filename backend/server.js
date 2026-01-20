require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();

app.use(cors());
app.use(express.json());

if (!fs.existsSync('./logs')) {
  fs.mkdirSync('./logs');
}

const logStream = fs.createWriteStream('./logs/access.log', { flags: 'a' });

app.use((req, res, next) => {
  logStream.write(`${new Date().toISOString()} - ${req.method} ${req.url}\n`);
  next();
});

app.get('/api/demo', (req, res) => {
  res.json({
    message: "API Demo Working",
    timestamp: new Date(),
    status: "success"
  });
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
