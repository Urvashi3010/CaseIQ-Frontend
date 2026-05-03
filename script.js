// --- REGISTER FUNCTION ---
document.getElementById("registerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !email || !password) {
    alert("Please fill all fields!");
    return;
  }

  // Save user data to localStorage (temporary demo)
  const user = { username, email, password };
  localStorage.setItem("caseiq_user", JSON.stringify(user));

  alert("✅ Registration Successful!");
  window.location.href = "index.html";
});

// --- LOGIN FUNCTION ---
document.getElementById("loginForm")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  const storedUser = JSON.parse(localStorage.getItem("caseiq_user"));

  if (!storedUser) {
    alert("⚠️ No user found! Please register first.");
    window.location.href = "register.html";
    return;
  }

  if (
    username === storedUser.username &&
    password === storedUser.password
  ) {
    alert(`🎉 Welcome, ${storedUser.username}!`);
    window.location.href = "dashboard.html";
  } else {
    alert("❌ Invalid credentials! Please try again.");
  }
});
// --- Fix for Link Clicks ---
document.getElementById("registerLink")?.addEventListener("click", (e) => {
  e.preventDefault();
  window.location.href = "register.html";
});

document.getElementById("loginLink")?.addEventListener("click", (e) => {
  e.preventDefault();
  window.location.href = "index.html";
});
// --- Registration form logic ---
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const user = { username, email, password };
    localStorage.setItem("caseiq_user", JSON.stringify(user));

    Swal.fire({
  title: "Registration Successful!",
  text: "Welcome to CaseIQ 🎉",
  icon: "success",
  confirmButtonColor: "#007bff"
});

    window.location.href = "index.html";
  });
}

// --- Login form logic ---
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const storedUser = JSON.parse(localStorage.getItem("caseiq_user"));
    if (!storedUser) {
      alert("⚠️ No user found! Please register first.");
      return;
    }

    if (
      storedUser.username === username &&
      storedUser.password === password
    ) {
      alert("✅ Login successful!");
      window.location.href = "dashboard.html";
    } else {
      alert("❌ Invalid username or password");
    }
  });
}
// Simple front-end login redirect simulation
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop normal reload

    const page = window.location.pathname;

    // choose dashboard based on which login page you’re on
    if (page.includes("admin-login")) {
      window.location.href = "../dashboard/admin-dashboard.html";
    } else if (page.includes("lawyer-login")) {
      window.location.href = "../dashboard/lawyer-dashboard.html";
    } else if (page.includes("user-login")) {
      window.location.href = "../dashboard/user-dashboard.html";
    } else {
      alert("Unknown login page!");
    }
  });
});
