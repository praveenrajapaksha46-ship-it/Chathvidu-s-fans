const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Static files (HTML, CSS, images, audio)
app.use(express.static(path.join(__dirname, "public")));

// Home route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Simple API (visitor count - memory only)
let visits = 0;

app.get("/api/visits", (req, res) => {
  visits++;
  res.json({ visits });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});