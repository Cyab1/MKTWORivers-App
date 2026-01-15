const router = require("express").Router();

const members = [
  {
    id: 1,
    name: "John Doe",
    tier: "Gold",
    joinDate: "2024-01-15",
    email: "john@example.com",
  },
  {
    id: 2,
    name: "Sarah Smith",
    tier: "Silver",
    joinDate: "2024-01-10",
    email: "sarah@example.com",
  },
  {
    id: 3,
    name: "Mike Johnson",
    tier: "Basic",
    joinDate: "2024-01-05",
    email: "mike@example.com",
  },
];

// Get all members
router.get("/", (req, res) => {
  res.json({
    count: members.length,
    members: members,
  });
});

// Get member by ID
router.get("/:id", (req, res) => {
  const member = members.find((m) => m.id === parseInt(req.params.id));

  if (!member) {
    return res.status(404).json({ error: "Member not found" });
  }

  res.json(member);
});

module.exports = router;
