// GREETING BAR 
function setGreeting() {
  const hour = new Date().getHours();
  let greeting, emoji;
  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning! We're open and ready to serve you.";
    emoji = "🌅";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon! Have a healthy and happy day.";
    emoji = "☀️";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening! Remember to take your medicines on time.";
    emoji = "🌇";
  } else {
    greeting = "Good Night! Rest well — your health is our priority.";
    emoji = "🌙";
  }
  document.getElementById("greeting-bar").textContent = emoji + "  " + greeting;
}
setGreeting();

// PAGE NAVIGATION 
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
  document.getElementById("page-" + id).classList.add("active");
  const btn = document.querySelector(`nav button[data-page="${id}"]`);
  if (btn) btn.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// PHARMACY PASSWORD 
const PHARMACY_PASSWORD = "pharma@123";

function checkMedPw() {
  const pw = document.getElementById("med-pw-input").value;
  if (pw === PHARMACY_PASSWORD) {
    document.getElementById("med-lock").style.display = "none";
    document.getElementById("med-content").style.display = "block";
  } else {
    document.getElementById("med-lock-err").classList.add("show");
    document.getElementById("med-pw-input").value = "";
  }
}

function lockMed() {
  document.getElementById("med-lock").style.display = "flex";
  document.getElementById("med-content").style.display = "none";
  document.getElementById("med-pw-input").value = "";
  document.getElementById("med-lock-err").classList.remove("show");
}

document.getElementById("med-pw-input").addEventListener("keydown", e => { if (e.key === "Enter") checkMedPw(); });

function checkOrdPw() {
  const pw = document.getElementById("ord-pw-input").value;
  if (pw === PHARMACY_PASSWORD) {
    document.getElementById("ord-lock").style.display = "none";
    document.getElementById("ord-content").style.display = "block";
  } else {
    document.getElementById("ord-lock-err").classList.add("show");
    document.getElementById("ord-pw-input").value = "";
  }
}

function lockOrd() {
  document.getElementById("ord-lock").style.display = "flex";
  document.getElementById("ord-content").style.display = "none";
  document.getElementById("ord-pw-input").value = "";
  document.getElementById("ord-lock-err").classList.remove("show");
}

document.getElementById("ord-pw-input").addEventListener("keydown", e => { if (e.key === "Enter") checkOrdPw(); });

// AUTO USER ID 
function generateUserId() {
  const name = document.getElementById("reg-name").value.trim();
  if (!name) {
    showErr("err-name", "err-name", true);
    document.getElementById("reg-name").classList.add("error");
    return;
  }
  const prefix = name.substring(0, 3).toUpperCase().replace(/[^A-Z]/g, "X");
  const suffix = Date.now().toString().slice(-4);
  document.getElementById("reg-userid").value = prefix + suffix;
  clearErr("err-userid");
  document.getElementById("reg-userid").classList.remove("error");
}

// REGISTRATION VALIDATION 
function showErr(inputId, errId, forceShow) {
  const errEl = document.getElementById(errId);
  if (errEl) errEl.classList.add("show");
  if (inputId) {
    const inp = document.getElementById(inputId);
    if (inp) inp.classList.add("error");
  }
}

function clearErr(errId) {
  const errEl = document.getElementById(errId);
  if (errEl) errEl.classList.remove("show");
}

function clearInputErr(inputId) {
  const inp = document.getElementById(inputId);
  if (inp) inp.classList.remove("error");
}

// Live validation
["reg-name","reg-userid","reg-email","reg-phone","reg-dob","reg-password","reg-confirm","reg-address"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("input", () => {
    el.classList.remove("error");
    const errId = "err-" + id.replace("reg-","");
    clearErr(errId);
  });
});

document.getElementById("reg-form").addEventListener("submit", function(e) {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById("reg-name").value.trim();
  const userid = document.getElementById("reg-userid").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const phone = document.getElementById("reg-phone").value.trim();
  const dob = document.getElementById("reg-dob").value;
  const pw = document.getElementById("reg-password").value;
  const confirm = document.getElementById("reg-confirm").value;
  const address = document.getElementById("reg-address").value.trim();
  const gender = document.querySelector('input[name="gender"]:checked');

  // Reset all errors
  ["reg-name","reg-userid","reg-email","reg-phone","reg-dob","reg-password","reg-confirm","reg-address"].forEach(id => {
    document.getElementById(id).classList.remove("error");
  });
  ["name","userid","email","phone","dob","password","confirm","address","gender"].forEach(e => clearErr("err-"+e));
  document.getElementById("reg-success").classList.remove("show");
  document.getElementById("reg-error").classList.remove("show");

  if (!name) { showErr("reg-name","err-name"); valid = false; }
  if (!userid || !/^[a-zA-Z0-9]+$/.test(userid)) { showErr("reg-userid","err-userid"); valid = false; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr("reg-email","err-email"); valid = false; }
  if (!phone || !/^[0-9]{10}$/.test(phone)) { showErr("reg-phone","err-phone"); valid = false; }
  if (!dob) { showErr("reg-dob","err-dob"); valid = false; }
  if (!pw || pw.length < 6) { showErr("reg-password","err-password"); valid = false; }
  if (!confirm || confirm !== pw) { showErr("reg-confirm","err-confirm"); valid = false; }
  if (!address) { showErr("reg-address","err-address"); valid = false; }
  if (!gender) { document.getElementById("err-gender").classList.add("show"); valid = false; }

  if (!valid) {
    document.getElementById("reg-error").classList.add("show");
    return;
  }

  document.getElementById("reg-success").classList.add("show");
  this.reset();
});

function resetRegForm() {
  document.getElementById("reg-form").reset();
  ["reg-name","reg-userid","reg-email","reg-phone","reg-dob","reg-password","reg-confirm","reg-address"].forEach(id => {
    document.getElementById(id).classList.remove("error");
  });
  ["name","userid","email","phone","dob","password","confirm","address","gender"].forEach(e => clearErr("err-"+e));
  document.getElementById("reg-success").classList.remove("show");
  document.getElementById("reg-error").classList.remove("show");
}

// MEDICINE FORM 
let medCount = 0;

document.getElementById("med-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const id = document.getElementById("m-id").value.trim();
  const name = document.getElementById("m-name").value.trim();
  const usage = document.getElementById("m-usage").value.trim();
  const timing = document.getElementById("m-timing").value;
  const qty = document.getElementById("m-qty").value;
  const price = document.getElementById("m-price").value;

  if (!id || !name || !usage || !qty || !price) return;

  const tbody = document.getElementById("med-tbody");
  if (medCount === 0) tbody.innerHTML = "";

  const row = tbody.insertRow();
  row.innerHTML = `
    <td>${id}</td>
    <td><strong>${name}</strong></td>
    <td>${usage}</td>
    <td>${timing}</td>
    <td>${qty}</td>
    <td>₹${parseFloat(price).toFixed(2)}</td>
  `;
  medCount++;
  document.getElementById("med-count").textContent = medCount + " medicine(s) in list";
  this.reset();
});

// ORDER FORM 
document.getElementById("ord-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const oid = document.getElementById("o-id").value.trim();
  const hosp = document.getElementById("o-hospital").value.trim();
  const med = document.getElementById("o-medicine").value.trim();
  const qty = document.getElementById("o-qty").value;
  const cname = document.getElementById("o-cname").value.trim();
  const userid = document.getElementById("o-userid").value.trim();
  const addr = document.getElementById("o-address").value.trim();
  const status = document.getElementById("o-status").value;

  if (!oid || !hosp || !med || !qty) return;

  const badgeClass = status === "Delivered" ? "badge-delivered" : status === "Processing" ? "badge-processing" : "badge-pending";

  const tbody = document.getElementById("ord-tbody");
  const row = tbody.insertRow();
  row.innerHTML = `
    <td>${oid}</td>
    <td>${hosp}</td>
    <td>${med}</td>
    <td>${qty}</td>
    <td>${cname}</td>
    <td>${addr}</td>
    <td><span class="badge ${badgeClass}">${status}</span></td>
  `;
  this.reset();
});

//  FEEDBACK FORM 
document.getElementById("fb-form").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("fb-success").classList.add("show");
  this.reset();
  setTimeout(() => document.getElementById("fb-success").classList.remove("show"), 4000);
});