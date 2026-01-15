const router = require("express").Router();

const leaderboard = [
  { rank: 1, name: "Sarah J", points: 1250, tier: "gold", classes: 24 },
  { rank: 2, name: "Mike T", points: 980, tier: "silver", classes: 18 },
  { rank: 3, name: "Lisa P", points: 875, tier: "gold", classes: 16 },
  { rank: 4, name: "John D", points: 720, tier: "silver", classes: 14 },
  { rank: 5, name: "Emma R", points: 650, tier: "basic", classes: 12 },
];

// Monthly leaderboard
router.get("/monthly", (req, res) => {
  res.json({
    month: "January 2024",
    leaderboard: leaderboard,
    updated: new Date().toISOString(),
  });
});

// Challenges
router.get("/challenges", (req, res) => {
  res.json({
    active: [
      {
        name: "8-Week Transformation",
        participants: 45,
        prize: "R1,000 + Free Month",
      },
      { name: "30-Day Streak", participants: 32, prize: "Premium Supplements" },
    ],
    upcoming: [
      { name: "Winter Warrior", startDate: "2024-06-01", duration: "60 days" },
    ],
  });
});

module.exports = router;
