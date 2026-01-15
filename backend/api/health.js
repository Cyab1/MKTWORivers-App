const router = require("express").Router();

router.get("/", (req, res) => {
  res.json({
    status: "operational",
    service: "MK Two Rivers Backend API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    endpoints: [
      "/api/auth/login",
      "/api/members",
      "/api/classes",
      "/api/admin/dashboard",
      "/api/news",
      "/api/leaderboard/monthly",
    ],
  });
});

module.exports = router;
