const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('<h1>Amazon Clone is Running 🚀</h1>');
});

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'Amazon Clone App' });
});

// optional: simple metrics endpoint if you add prom-client later
app.get('/metrics', (req, res) => {
  res.set('Content-Type', 'text/plain');
  res.send('# metrics will be added later');
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Amazon Clone running on port ${port}`));
