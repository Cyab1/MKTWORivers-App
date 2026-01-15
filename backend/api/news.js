const router = require("express").Router();

const news = [
  {
    id: 1,
    type: "success",
    title: "Member Transformation: Lost 15kg in 3 Months",
    excerpt: "See how John achieved amazing results with our Gold program",
    date: "2024-01-15",
    category: "transformations",
  },
  {
    id: 2,
    type: "nutrition",
    title: "5 Post-Workout Meal Recipes",
    excerpt: "Fuel your recovery with these easy-to-make meals",
    date: "2024-01-10",
    category: "nutrition",
  },
  {
    id: 3,
    type: "event",
    title: "HYROX Competition Winners Announced",
    excerpt: "See who dominated our latest fitness challenge",
    date: "2024-01-08",
    category: "events",
  },
];

router.get("/", (req, res) => {
  res.json({
    count: news.length,
    articles: news,
    categories: ["transformations", "nutrition", "events", "updates"],
  });
});

module.exports = router;
