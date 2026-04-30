console.log("App.js loaded");

// ===== FIXED LOGIN =====

const validEmail = "test@gmail.com";
const validPassword = "test1234";

function login() {
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const msg = document.getElementById("msg");

  if (!emailInput || !passwordInput) {
    alert("Input fields not found!");
    return;
  }

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  console.log("Entered:", email, password);

  if (email === validEmail && password === validPassword) {
    console.log("Login success");

    localStorage.setItem("loggedIn", "true");

    window.location.href = "dashboard.html";
  } else {
    console.log("Login failed");

    msg.innerText = "Invalid email or password";
  }
}

// ===== LOGOUT =====

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

// ===== DISEASE DATA =====

const diseases = [
  {
    name: "Flu",
    match: ["fever", "cough"],
    symptoms: ["Body ache", "Fatigue", "Chills"],
    cure: ["Rest", "Warm fluids"]
  },
  {
    name: "COVID-19",
    match: ["fever", "cough", "loss of smell"],
    symptoms: ["Breathing issues", "Fatigue"],
    cure: ["Isolation", "Hydration"]
  },
  {
    name: "Migraine",
    match: ["headache"],
    symptoms: ["Nausea", "Light sensitivity"],
    cure: ["Rest", "Avoid screens"]
  }
];

// ===== RISK =====

function calculateRisk(hr, sys, dia, sugar) {
  let score = 0;

  if (hr < 60 || hr > 100) score++;
  if (sys > 130 || dia > 90) score += 2;
  if (sugar > 140) score += 2;

  if (score >= 4) return "HIGH RISK ⚠️";
  if (score >= 2) return "MEDIUM RISK ⚡";
  return "LOW RISK ✅";
}

// ===== ANALYZE =====

function analyze() {
  const input = document.getElementById("symptoms")?.value.toLowerCase() || "";

  const hr = +document.getElementById("hr")?.value || 0;
  const sys = +document.getElementById("sys")?.value || 0;
  const dia = +document.getElementById("dia")?.value || 0;
  const sugar = +document.getElementById("sugar")?.value || 0;

  let found = null;

  for (let d of diseases) {
    if (d.match.every(s => input.includes(s))) {
      found = d;
      break;
    }
  }

  const risk = calculateRisk(hr, sys, dia, sugar);

  let html = "";

  if (found) {
    html += `<p><strong>Disease:</strong> ${found.name}</p>`;
    html += `<p><strong>Risk:</strong> ${risk}</p>`;

    html += `<p><strong>Symptoms:</strong></p><ul>`;
    found.symptoms.forEach(s => html += `<li>${s}</li>`);
    html += `</ul>`;

    html += `<p><strong>Care:</strong></p><ul>`;
    found.cure.forEach(c => html += `<li>${c}</li>`);
    html += `</ul>`;
  } else {
    html = `<p>No clear disease found</p><p>Risk: ${risk}</p>`;
  }

  html += `<p style="color:orange;">Consult a doctor</p>`;

  const resultDiv = document.getElementById("result");
  if (resultDiv) resultDiv.innerHTML = html;
}