const express = require("express");
const router = express.Router();

const users = [
  {
    id: "user-001",
    email: "member@example.com",
    password: "password123", // For demo only
    tier: "silver",
    name: "Demo Member",
    joinDate: "2024-01-15",
    permissions: ["view_classes", "book_classes", "chat"],
  },
];

// Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  res.json({
    success: true,
    token: `demo-token-${user.id}`,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      tier: user.tier,
    },
  });
});

// Register
router.post("/register", (req, res) => {
  const { email, password, name, tier = "basic" } = req.body;

  const newUser = {
    id: `user-${Date.now()}`,
    email,
    password,
    name,
    tier,
    joinDate: new Date().toISOString().split("T")[0],
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "Registration successful",
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      tier: newUser.tier,
    },
  });
});

module.exports = router;
