const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Sample data
let users = [
  { id: 1, name: "Irphan", email: "irphan@example.com" },
  { id: 2, name: "Ahmed", email: "ahmed@example.com" }
];

// Routes
app.get("/", (req, res) => {
  res.send("🚀 Backend running...");
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;
  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);
  res.json(newUser);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Backend running at http://localhost:${PORT}`));

