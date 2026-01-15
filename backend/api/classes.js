const router = require("express").Router();

const classes = [
  {
    id: 1,
    name: "Morning Yoga",
    time: "07:00",
    instructor: "Jane",
    spots: 12,
    booked: 3,
  },
  {
    id: 2,
    name: "HIIT Training",
    time: "18:00",
    instructor: "Mike",
    spots: 8,
    booked: 6,
  },
  {
    id: 3,
    name: "CrossFit",
    time: "17:00",
    instructor: "Alex",
    spots: 10,
    booked: 10,
  },
];

// Get all classes
router.get("/", (req, res) => {
  res.json({
    count: classes.length,
    classes: classes.map((c) => ({
      ...c,
      available: c.spots - c.booked,
    })),
  });
});

// Book a class
router.post("/:id/book", (req, res) => {
  const classId = parseInt(req.params.id);
  const gymClass = classes.find((c) => c.id === classId);

  if (!gymClass) {
    return res.status(404).json({ error: "Class not found" });
  }

  if (gymClass.booked >= gymClass.spots) {
    return res.status(400).json({ error: "Class is full" });
  }

  gymClass.booked += 1;

  res.json({
    success: true,
    message: "Booking confirmed",
    bookingId: `BOOK-${Date.now()}`,
    class: gymClass.name,
    time: gymClass.time,
    spotsLeft: gymClass.spots - gymClass.booked,
  });
});

module.exports = router;
