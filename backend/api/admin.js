const router = require("express").Router();

// Admin dashboard
router.get("/dashboard", (req, res) => {
  res.json({
    revenue: {
      today: 1245,
      thisMonth: 18920,
      lastMonth: 17500,
      trend: "up",
    },
    members: {
      total: 143,
      byTier: { basic: 41, silver: 87, gold: 15 },
      newThisWeek: 12,
    },
    bookings: {
      today: 8,
      thisWeek: 84,
      occupancyRate: "78%",
    },
    popularClasses: [
      { name: "HIIT Training", attendance: 95 },
      { name: "Morning Yoga", attendance: 88 },
      { name: "CrossFit", attendance: 92 },
    ],
  });
});

module.exports = router;
