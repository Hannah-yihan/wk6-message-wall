// WK6 — a minimal message wall: Express server + JSON file storage
// Run: node WK6.js   then open http://localhost:3000

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(express.json());            // parse JSON request bodies
app.use(express.static('public'));  // serve public/ — "/" resolves to index.html

// Read every message; return an empty list if the file is missing or damaged
function readData() {
  if (!fs.existsSync(DATA_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (err) {
    return [];
  }
}

// GET /api/messages — return the whole list
app.get('/api/messages', (req, res) => {
  res.json(readData());
});

// POST /api/messages — append one message
app.post('/api/messages', (req, res) => {
  const text = (req.body.text || '').trim();
  if (!text) return res.status(400).json({ error: 'Message cannot be empty.' });

  const list = readData();
  list.push({ text: text, time: Date.now() });
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf8');

  res.json({ ok: true, count: list.length });
});

// GET /api/messages/:index — fetch a single message (params-route example)
app.get('/api/messages/:index', (req, res) => {
  const list = readData();
  const item = list[Number(req.params.index)];
  if (!item) return res.status(404).json({ error: 'No message at that index.' });
  res.json(item);
});

// Optional: filter by keyword with a query parameter, e.g. /api/messages?q=hello
app.get('/api/search', (req, res) => {
  const q = String(req.query.q || '').toLowerCase();
  if (!q) return res.status(400).json({ error: 'Missing q parameter.' });
  const hits = readData().filter(function (m) {
    return m.text.toLowerCase().indexOf(q) !== -1;
  });
  res.json(hits);
});

app.listen(PORT, function () {
  console.log('Running at http://localhost:' + PORT);
});
