const API_BASE = "http://localhost:3000/api";

// Theme Toggle
function toggleTheme() {
  const body = document.body;
  const themeIcon = document.getElementById("theme-icon");
  const themeText = document.getElementById("theme-text");

  if (body.classList.contains("dark-mode")) {
    body.classList.remove("dark-mode");
    body.classList.add("light-mode");
    themeIcon.textContent = "☀️";
    themeText.textContent = "Light Mode";
  } else {
    body.classList.remove("light-mode");
    body.classList.add("dark-mode");
    themeIcon.textContent = "🌙";
    themeText.textContent = "Dark Mode";
  }
}

// API Functions
async function testAPI() {
  const resultDiv = document.getElementById("api-result");
  showLoading(resultDiv);

  try {
    const response = await fetch(`${API_BASE}/health`);
    const data = await response.json();

    resultDiv.innerHTML = `
      <div class="success-message">
        ✅ <strong>Connection Successful!</strong>
        <div class="api-details">
          <p><strong>Service:</strong> ${data.service}</p>
          <p><strong>Status:</strong> <span class="status-online">${
            data.status
          }</span></p>
          <p><strong>Version:</strong> ${data.version}</p>
          <p><strong>Time:</strong> ${new Date(
            data.timestamp
          ).toLocaleTimeString()}</p>
        </div>
      </div>
    `;
  } catch (error) {
    showError(resultDiv, `Connection failed: ${error.message}`);
  }
}

// Member Functions
async function registerMember() {
  const output = document.getElementById("demo-output");
  showLoading(output, "Registering new member...");

  const memberData = {
    email: `member${Date.now()}@example.com`,
    password: "password123",
    name: "Demo Member",
    tier: "silver",
  };

  try {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(memberData),
    });

    const data = await response.json();
    output.innerHTML = formatJSON(data);
  } catch (error) {
    showError(output, error.message);
  }
}

async function viewMembers() {
  const output = document.getElementById("demo-output");
  showLoading(output, "Loading members...");

  try {
    const response = await fetch(`${API_BASE}/members`);
    const data = await response.json();
    output.innerHTML = formatJSON(data);
  } catch (error) {
    showError(output, error.message);
  }
}

// Class Booking Functions
async function viewClasses() {
  const output = document.getElementById("demo-output");
  showLoading(output, "Loading classes...");

  try {
    const response = await fetch(`${API_BASE}/classes`);
    const data = await response.json();
    output.innerHTML = formatJSON(data);
  } catch (error) {
    showError(output, error.message);
  }
}

async function bookClass() {
  const output = document.getElementById("demo-output");
  showLoading(output, "Booking class...");

  try {
    const response = await fetch(`${API_BASE}/classes/1/book`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        memberId: "demo-001",
        memberName: "Demo User",
      }),
    });

    const data = await response.json();
    output.innerHTML = formatJSON(data);
  } catch (error) {
    showError(output, error.message);
  }
}

// Admin Functions
async function viewAdminDashboard() {
  const output = document.getElementById("demo-output");
  showLoading(output, "Loading admin dashboard...");

  try {
    const response = await fetch(`${API_BASE}/admin/dashboard`);
    const data = await response.json();
    output.innerHTML = formatJSON(data);
  } catch (error) {
    showError(output, error.message);
  }
}

// News & Leaderboard
async function viewNews() {
  const output = document.getElementById("demo-output");
  showLoading(output, "Loading news...");

  try {
    const response = await fetch(`${API_BASE}/news`);
    const data = await response.json();
    output.innerHTML = formatJSON(data);
  } catch (error) {
    showError(output, error.message);
  }
}

async function viewLeaderboard() {
  const output = document.getElementById("demo-output");
  showLoading(output, "Loading leaderboard...");

  try {
    const response = await fetch(`${API_BASE}/leaderboard/monthly`);
    const data = await response.json();
    output.innerHTML = formatJSON(data);
  } catch (error) {
    showError(output, error.message);
  }
}

// Payment Functions
async function viewPaymentPlans() {
  const output = document.getElementById("demo-output");
  showLoading(output, "Loading payment plans...");

  try {
    const response = await fetch(`${API_BASE}/payments/plans`);
    const data = await response.json();
    output.innerHTML = formatJSON(data);
  } catch (error) {
    showError(output, error.message);
  }
}

async function simulatePayment() {
  const output = document.getElementById("demo-output");
  showLoading(output, "Processing payment...");

  const paymentData = {
    event: "charge.success",
    data: {
      amount: 19900,
      currency: "ZAR",
      customer: { email: "member@example.com", name: "Demo User" },
      plan: { plan_code: "PLAN_SILVER_R199" },
    },
  };

  try {
    const response = await fetch(`${API_BASE}/payments/webhook/paystack`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(paymentData),
    });

    const data = await response.json();
    output.innerHTML = formatJSON(data);
  } catch (error) {
    showError(output, error.message);
  }
}

// QR Scanner Simulation
function simulateQRScan() {
  const output = document.getElementById("demo-output");
  output.innerHTML = `
  📱 QR Scanner Demo
  
  Scanning equipment QR code...
  
  ✅ Scanned: TREADMILL #3
  ✅ Member: Demo User (Silver)
  ✅ Workout logged: 30 minutes cardio
  ✅ Calories burned: 320
  ✅ Points earned: 50
  
  Features:
  1. Real-time equipment tracking
  2. Automatic workout logging
  3. Integration with leaderboard
  4. Maintenance alerts for staff
  5. Usage analytics for management
  
  Status: Ready for camera integration
  `;
}

// Helper Functions
function showLoading(element, message = "Loading...") {
  element.innerHTML = `<div class="loading">⏳ ${message}</div>`;
}

function showError(element, message) {
  element.innerHTML = `<div class="error">❌ Error: ${message}</div>`;
}

function formatJSON(data) {
  return `<pre>${JSON.stringify(data, null, 2)}</pre>`;
}

// Test All Endpoints
async function testAllEndpoints() {
  const endpoints = [
    "/health",
    "/members",
    "/classes",
    "/admin/dashboard",
    "/news",
    "/leaderboard/monthly",
    "/payments/plans",
  ];

  const output = document.getElementById("api-result");
  showLoading(output, "Testing all endpoints...");

  let results = [];

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`);
      results.push({
        endpoint,
        status: response.status,
        ok: response.ok,
      });
    } catch (error) {
      results.push({
        endpoint,
        status: "ERROR",
        ok: false,
      });
    }
  }

  const successCount = results.filter((r) => r.ok).length;
  const totalCount = results.length;

  output.innerHTML = `
    <div class="test-results">
      <h4>✅ ${successCount}/${totalCount} Endpoints Working</h4>
      ${results
        .map(
          (r) => `
        <div class="endpoint-result ${r.ok ? "success" : "error"}">
          ${r.ok ? "✅" : "❌"} ${r.endpoint} - ${r.status}
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

// Initialize on load
document.addEventListener("DOMContentLoaded", () => {
  // Test API on load
  testAPI();

  // Add Instagram gallery images (sample URLs)
  const instagramImages = [
    "https://images.unsplash.com/photo-1534367507877-0edd93bd013b?auto=format&fit=crop&w=500", // Gym equipment
    "https://images.unsplash.com/photo-1534367507877-0edd93bd013b?auto=format&fit=crop&w=500", // Class session
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=500", // Training
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=500", // Weights
  ];

  // In production, use actual Instagram API to fetch photos
  console.log("App initialized. Backend connected.");
});
