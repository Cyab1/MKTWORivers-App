const router = require("express").Router();

// Payment webhook (for Paystack)
router.post("/webhook/paystack", (req, res) => {
  const { event, data } = req.body;

  console.log(`💰 Payment webhook: ${event}`);

  // In production: Verify signature and process payment

  res.json({
    received: true,
    event: event,
    message: "Payment processed",
    timestamp: new Date().toISOString(),
  });
});

// Get payment plans
router.get("/plans", (req, res) => {
  res.json({
    plans: [
      {
        id: "basic",
        name: "Basic",
        price: 99,
        currency: "ZAR",
        interval: "monthly",
        features: ["Gym Access", "News & Events"],
      },
      {
        id: "silver",
        name: "Silver",
        price: 199,
        currency: "ZAR",
        interval: "monthly",
        features: [
          "All Basic features",
          "Class Booking",
          "Community Chat",
          "No Ads",
        ],
      },
      {
        id: "gold",
        name: "Gold",
        price: 499,
        currency: "ZAR",
        interval: "monthly",
        features: [
          "All Silver features",
          "Meal Plans",
          "Body Tracker",
          "Discount Coupons",
        ],
      },
    ],
  });
});

// Payment history
router.get("/history", (req, res) => {
  res.json({
    payments: [
      {
        id: "pay-001",
        amount: 199,
        currency: "ZAR",
        tier: "Silver",
        date: "2024-01-15",
        status: "success",
        member: "Demo User",
      },
      {
        id: "pay-002",
        amount: 499,
        currency: "ZAR",
        tier: "Gold",
        date: "2024-01-10",
        status: "success",
        member: "Test Member",
      },
    ],
  });
});

module.exports = router;
