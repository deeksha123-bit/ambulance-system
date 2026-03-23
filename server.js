const express = require("express");
const path = require("path");
const app = express();
const PORT = 5500; // safe port

app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, "public")));

// Serve drivers.html at root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "drivers.html"));
});

// In-memory driver storage
let drivers = [];

// Driver registration
app.post("/register", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Email and password required" });

  if (drivers.find(d => d.email === email)) {
    return res.status(400).json({ message: "Driver already registered" });
  }

  const driver = { id: drivers.length + 1, email, password };
  drivers.push(driver);
  console.log("✅ New driver registered:", driver);
  res.json({ message: "Driver registered successfully", driver });
});

// Optional: get all drivers
app.get("/drivers", (req, res) => {
  res.json(drivers);
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
