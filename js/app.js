const API_BASE = "/api/index.php?route=";
let customerSession = null;

/* ---------------- LOGIN ---------------- */

async function login() {
  const username = document.getElementById("usernameInput")?.value.trim();
  const password = document.getElementById("passwordInput")?.value.trim();

  if (!username || !password) {
    alert("Enter username and password");
    return;
  }

  const res = await fetch(API_BASE + "login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();

  if (data.success) {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("customerSession", JSON.stringify(data.user || {}));
    hideLogin();

    // Redirect back if needed
    const redirect = localStorage.getItem("redirectAfterLogin");
    if (redirect) {
      localStorage.removeItem("redirectAfterLogin");
      location.href = redirect;
    } 
    else if(localStorage.getItem("payIntent")==="home") {
      proceedAfterLogin();
    }
    else {
      location.href = "/dashboard.html";
    }

  } else {
    alert(data.error || "Login failed");
  }
}

/* ---------------- HomepayNOw ---------------- */


function homePayNow() {
  // Mark that payment was initiated from home page
  localStorage.setItem("payIntent", "home");

  // If already logged in → go directly
  if (localStorage.getItem("loggedIn")) {
    proceedAfterLogin();
  } else {
    showLogin();
  }
}

async function proceedAfterLogin() {
  try {
    const res = await fetch(API_BASE + "dashboard");
    const customer = await res.json();

    // Save customer for order summary
    localStorage.setItem("customerData", JSON.stringify(customer));

    const balance = Number(customer.balance_amout || customer.balance || 0);

    // Clear intent
    localStorage.removeItem("payIntent");

    if (balance > 0) {
      window.location.href = "/order-summary.html";
    } else {
      alert("✅ No pending amount.");
    }

  } catch (err) {
    alert("Unable to fetch account details. Please try again.");
  }
}



/* ---------------- DASHBOARD ---------------- */

async function loadDashboard() {
  const saved = localStorage.getItem("customerSession");

  if (!saved) {
    alert("Session expired. Please login.");
    location.href = "/";
    return;
  }

  const customer = JSON.parse(saved);
  customerSession = customer;

  // Avatar
  const initials =
    (customer.firstname?.[0] || "") +
    (customer.lastname?.[0] || "") || "VC";

  document.getElementById("avatar").innerText = initials;
  document.getElementById("name").innerText =
    customer.firstname + " " + customer.lastname;

  document.getElementById("accId").innerText = customer.accid || "";
  document.getElementById("status").innerText = customer.status || "-";
  document.getElementById("connection").innerText =
    customer.online_status || "Offline";

  document.getElementById("expiry").innerText = customer.expiration || "-";
  document.getElementById("package").innerText = customer.package || "-";
  document.getElementById("subplan").innerText = customer.sub_plan || "-";

  document.getElementById("balance").innerText =
    "₹" + (customer.balance_amout || 0);

  document.getElementById("fupBalance").innerText =
    customer.fup_balance || "Unlimited";

  // Usage calculation
  let usedPercent = 0;
  if (customer.fup_quota && customer.fup_quota_limit) {
    const remaining = parseFloat(customer.fup_balance);
    const limit = customer.fup_quota_limit;
    usedPercent = 100 - (remaining / limit) * 100;
  }

  usedPercent = Math.min(100, Math.max(0, usedPercent || 0));
  document.getElementById("usageBar").style.width = usedPercent + "%";
  document.getElementById("usageText").innerText =
    usedPercent.toFixed(1) + "% used";

  document.getElementById("personalInfo").innerHTML = `
    <div><b>Mobile:</b> ${customer.mobile || "-"}</div>
    <div><b>Email:</b> ${customer.email || "-"}</div>
  `;

  document.getElementById("addressInfo").innerHTML = `
    <div><b>Verified:</b> ${customer.verified || "-"}</div>
  `;
}

/* ---------------- PAYMENT ---------------- */

function payNow() {
  if (!customerSession) {
    alert("Login required");
    showLogin();
    localStorage.setItem("redirectAfterLogin", "/order-summary.html");
    return;
  }
    const saved = localStorage.getItem("customerSession");
  const customer = JSON.parse(saved);

  localStorage.setItem("customerData", JSON.stringify(customerSession));

  
      const balance = Number(customer.balance_amout || customer.balance || 0);
if (balance > 0) {
      window.location.href = "/order-summary.html";
    } else {
      alert("✅ No pending amount.");
    }
  //location.href = "/order-summary.html";
}

/* ---------------- LOGOUT ---------------- */

async function logout() {
  await fetch(API_BASE + "logout", { method: "POST" });
  localStorage.clear();
  location.href = "/";
}

/* ---------------- NAVBAR ---------------- */

async function updateNavbar() {
  const loggedIn = localStorage.getItem("loggedIn");

  const loginNav = document.getElementById("loginNav");
  const dashboardNav = document.getElementById("dashboardNav");
  const logoutNav = document.getElementById("logoutNav");

  if (loggedIn) {
    loginNav?.classList.add("d-none");
    dashboardNav?.classList.remove("d-none");
    logoutNav?.classList.remove("d-none");
  } else {
    loginNav?.classList.remove("d-none");
    dashboardNav?.classList.add("d-none");
    logoutNav?.classList.add("d-none");
  }
}

/* ---------------- LOGIN MODAL ---------------- */

function showLogin() {
  const modal = document.getElementById("loginModal");
  if (!modal) return;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function hideLogin() {
  const modal = document.getElementById("loginModal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "auto";
}

/* ---------------- AUTO INIT ---------------- */

document.addEventListener("DOMContentLoaded", () => {

  updateNavbar();

  if (location.pathname.includes("dashboard")) {
    loadDashboard();
  }

  // Close modal on outside click
  const modal = document.getElementById("loginModal");
  if (modal) {
    modal.addEventListener("click", e => {
      if (e.target === modal) hideLogin();
    });
  }

  // ðŸ”’ Protect payment page
  if (location.pathname.includes("order-summary")) {
    if (!localStorage.getItem("loggedIn")) {
      showLogin();
      localStorage.setItem("redirectAfterLogin", "/order-summary.html");
    }
  }

});
