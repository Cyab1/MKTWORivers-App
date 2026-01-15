const router = require("express").Router();

// Simulate Paystack webhook
router.post("/webhook/paystack", (req, res) => {
  const { event, data } = req.body;

  console.log(`Payment webhook received: ${event}`);

  // In production: process payment and update user tier

  res.json({
    received: true,
    event: event,
    processed: true,
    timestamp: new Date().toISOString(),
  });
});

// Get payment history
router.get("/history", (req, res) => {
  res.json({
    payments: [
      {
        id: "pay-001",
        amount: 499,
        tier: "Gold",
        date: "2024-01-15",
        status: "success",
      },
      {
        id: "pay-002",
        amount: 199,
        tier: "Silver",
        date: "2024-01-10",
        status: "success",
      },
      {
        id: "pay-003",
        amount: 99,
        tier: "Basic",
        date: "2024-01-05",
        status: "success",
      },
    ],
  });
});

module.exports = router;
