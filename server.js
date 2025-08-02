
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const publicDir = path.join(__dirname, 'public');

// 1️⃣  Serve static assets first
app.use('/assets', express.static(path.join(publicDir, 'assets')));

// 2️⃣  Fallback middleware – every non‑asset request gets index.html
app.use((req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
