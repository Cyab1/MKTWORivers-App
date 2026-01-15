const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Log all requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});

// Get absolute paths
const frontendPath = path.join(__dirname, "../frontend");
const srcPath = path.join(__dirname, "../frontend/src");
const pagesPath = path.join(__dirname, "../frontend/src/pages");
const componentsPath = path.join(__dirname, "../frontend/src/components");

console.log("Checking paths...");
console.log("Frontend path:", frontendPath);
console.log("Src path:", srcPath);
console.log("Pages path:", pagesPath);

// Check if paths exist
[frontendPath, srcPath, pagesPath].forEach((p) => {
  if (!fs.existsSync(p)) {
    console.error(`❌ ERROR: Path not found: ${p}`);
  } else {
    console.log(`✅ Path exists: ${p}`);
  }
});

// Serve static files from correct locations
app.use(express.static(frontendPath));
app.use("/src", express.static(srcPath));
app.use("/components", express.static(componentsPath));
app.use("/pages", express.static(pagesPath));

// Import API routes
try {
  const authRoutes = require("./api/auth");
  const memberRoutes = require("./api/members");
  const classRoutes = require("./api/classes");
  const adminRoutes = require("./api/admin");
  const newsRoutes = require("./api/news");
  const leaderboardRoutes = require("./api/leaderboard");
  const paymentRoutes = require("./api/payments");
  const healthRoutes = require("./api/health");

  // Mount API routes
  app.use("/api/auth", authRoutes);
  app.use("/api/members", memberRoutes);
  app.use("/api/classes", classRoutes);
  app.use("/api/admin", adminRoutes);
  app.use("/api/news", newsRoutes);
  app.use("/api/leaderboard", leaderboardRoutes);
  app.use("/api/payments", paymentRoutes);
  app.use("/api/health", healthRoutes);

  console.log("✅ API routes loaded");
} catch (error) {
  console.error("❌ Error loading API routes:", error.message);
}

// Define page routes for YOUR ACTUAL STRUCTURE
const pages = [
  { route: "/", file: "index.html" }, // This is in frontend/
  { route: "/register", file: "src/pages/register.html" },
  { route: "/chat", file: "src/pages/chat.html" },
  { route: "/payment", file: "src/pages/payment.html" },
  { route: "/dashboard", file: "src/pages/dashboard.html" },
  { route: "/classes", file: "src/pages/classes.html" },
  { route: "/profile", file: "src/pages/profile.html" },
  { route: "/admin", file: "src/pages/admin.html" },
  { route: "/leaderboard", file: "src/pages/leaderboard.html" },
];

// Register each page route
pages.forEach(({ route, file }) => {
  const filePath = path.join(frontendPath, file);

  app.get(route, (req, res) => {
    console.log(`📄 Serving: ${route} -> ${filePath}`);

    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
    } else {
      console.error(`❌ File not found: ${filePath}`);
      res.status(404).send(`
        <html>
          <body style="background: black; color: white; padding: 50px; font-family: Arial;">
            <h1>⚠️ File Not Found</h1>
            <p>Could not find: <strong>${file}</strong></p>
            <p>Full path: ${filePath}</p>
            <p>Please check your file structure.</p>
            <p><a href="/" style="color: #ff5f07;">Go to Home</a></p>
          </body>
        </html>
      `);
    }
  });

  console.log(`✅ Registered route: ${route} -> ${filePath}`);
});

// Health endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "running",
    time: new Date().toISOString(),
    structure: {
      frontend: frontendPath,
      src: srcPath,
      pages: pagesPath,
    },
  });
});

// Catch-all for SPA routing
app.get("*", (req, res) => {
  console.log(`🔍 404: ${req.path}`);

  // Check if it's an API request
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({
      success: false,
      error: "API endpoint not found",
      path: req.path,
    });
  }

  // For frontend, serve index.html
  const indexPath = path.join(frontendPath, "index.html");
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).send(`
      <html>
        <body style="background: black; color: white; padding: 50px; font-family: Arial;">
          <h1>404 - Page Not Found</h1>
          <p>Path: ${req.path}</p>
          <p>Even index.html is missing!</p>
        </body>
      </html>
    `);
  }
});

// Error handling
app.use((err, req, res, next) => {
  console.error("🔥 Server error:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error",
    message: err.message,
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
  🚀 MK Two Rivers Fitness Server Started!
  ============================================
  📍 Server: http://localhost:${PORT}
  📍 Health: http://localhost:${PORT}/health
  
  📋 Available Pages:
  ============================================
  ✅ Home:        http://localhost:${PORT}/
  ✅ Register:    http://localhost:${PORT}/register
  ✅ Chat:        http://localhost:${PORT}/chat
  ✅ Payment:     http://localhost:${PORT}/payment
  ✅ Dashboard:   http://localhost:${PORT}/dashboard
  ✅ Classes:     http://localhost:${PORT}/classes
  ✅ Profile:     http://localhost:${PORT}/profile
  ✅ Admin:       http://localhost:${PORT}/admin
  ✅ Leaderboard: http://localhost:${PORT}/leaderboard
  
  🗄️  API Endpoints:
  ============================================
  🔐 Auth:       http://localhost:${PORT}/api/auth
  👥 Members:    http://localhost:${PORT}/api/members
  🏋️  Classes:   http://localhost:${PORT}/api/classes
  💳 Payments:   http://localhost:${PORT}/api/payments
  
  📁 File Structure:
  ============================================
  Frontend:     ${frontendPath}
  Src:          ${srcPath}
  Pages:        ${pagesPath}
  
  ⚡ Server running on port ${PORT}
  `);
});
