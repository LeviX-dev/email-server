const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// in-memory storage (temporary)
let visits = [];

// API to track visit
app.post("/api/visit", (req, res) => {
  const ip =
    req.headers["x-forwarded-for"] ||
    req.socket.remoteAddress;

  const userAgent = req.headers["user-agent"];

  const visit = {
    ip,
    userAgent,
    time: new Date().toISOString(),
  };

  visits.push(visit);

  console.log("New visit:", visit);

  res.status(200).json({ success: true });
});

// API to see visits
app.get("/api/visits", (req, res) => {
  res.json(visits);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});