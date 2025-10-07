const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

const sampleData = {
  field1: { soilMoisture: 45, temperature: 28, cropHealth: 85 },
  field2: { soilMoisture: 55, temperature: 30, cropHealth: 90 }
};

app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

app.get('/api/data', (req, res) => {
  res.json(sampleData);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
