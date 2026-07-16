const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const PORT = 5000;

// Dummy Database
const users = [
  {
    id: 1,
    name: "Rahul Rajput",
    email: "rahul@gmail.com",
    age: 24,
  },
  {
    id: 2,
    name: "Saloni Rana",
    email: "saloni@gmail.com",
    age: 23,
  },
  {
    id: 3,
    name: "Sandhya Rana",
    email: "sandhya@gmail.com",
    age: 22,
  },
];

// Home Route
app.get("/", (req, res) => {
  res.send("Server is Running...");
});

// Users API
app.get("/users", (req, res) => {
  res.json(users);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});