// =========================
// GREETING BAR
// =========================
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

  const greetingBar = document.getElementById("greeting-bar");

  if (greetingBar) {
    greetingBar.textContent = emoji + " " + greeting;
  }
}

// =========================
// PAGE NAVIGATION
// =========================
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => {
    p.classList.remove("active");
  });

  document.querySelectorAll("nav button").forEach(b => {
    b.classList.remove("active");
  });

  const page = document.getElementById("page-" + id);

  if (page) {
    page.classList.add("active");
  }

  const btn = document.querySelector(`nav button[data-page="${id}"]`);

  if (btn) {
    btn.classList.add("active");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// =========================
// PHARMACY PASSWORD
// =========================
const PHARMACY_PASSWORD = "pharma@123";

function checkMedPw() {
  const input = document.getElementById("med-pw-input");

  if (!input) return;

  const pw = input.value;

  if (pw === PHARMACY_PASSWORD) {

    const medLock = document.getElementById("med-lock");
    const medContent = document.getElementById("med-content");

    if (medLock) medLock.style.display = "none";
    if (medContent) medContent.style.display = "block";

  } else {

    const err = document.getElementById("med-lock-err");

    if (err) err.classList.add("show");

    input.value = "";
  }
}

function lockMed() {
  const medLock = document.getElementById("med-lock");
  const medContent = document.getElementById("med-content");
  const input = document.getElementById("med-pw-input");
  const err = document.getElementById("med-lock-err");

  if (medLock) medLock.style.display = "flex";
  if (medContent) medContent.style.display = "none";
  if (input) input.value = "";
  if (err) err.classList.remove("show");
}

// =========================
// ORDER PASSWORD
// =========================
function checkOrdPw() {
  const input = document.getElementById("ord-pw-input");

  if (!input) return;

  const pw = input.value;

  if (pw === PHARMACY_PASSWORD) {

    const ordLock = document.getElementById("ord-lock");
    const ordContent = document.getElementById("ord-content");

    if (ordLock) ordLock.style.display = "none";
    if (ordContent) ordContent.style.display = "block";

  } else {

    const err = document.getElementById("ord-lock-err");

    if (err) err.classList.add("show");

    input.value = "";
  }
}

function lockOrd() {
  const ordLock = document.getElementById("ord-lock");
  const ordContent = document.getElementById("ord-content");
  const input = document.getElementById("ord-pw-input");
  const err = document.getElementById("ord-lock-err");

  if (ordLock) ordLock.style.display = "flex";
  if (ordContent) ordContent.style.display = "none";
  if (input) input.value = "";
  if (err) err.classList.remove("show");
}

// =========================
// AUTO USER ID
// =========================
function generateUserId() {
  const nameInput = document.getElementById("reg-name");
  const userIdInput = document.getElementById("reg-userid");

  if (!nameInput || !userIdInput) return;

  const name = nameInput.value.trim();

  if (!name) {
    showErr("reg-name", "err-name");
    return;
  }

  const prefix = name
    .substring(0, 3)
    .toUpperCase()
    .replace(/[^A-Z]/g, "X");

  const suffix = Date.now().toString().slice(-4);

  userIdInput.value = prefix + suffix;

  clearErr("err-userid");
  userIdInput.classList.remove("error");
}

// =========================
// ERROR FUNCTIONS
// =========================
function showErr(inputId, errId) {

  const errEl = document.getElementById(errId);

  if (errEl) {
    errEl.classList.add("show");
  }

  if (inputId) {
    const input = document.getElementById(inputId);

    if (input) {
      input.classList.add("error");
    }
  }
}

function clearErr(errId) {
  const errEl = document.getElementById(errId);

  if (errEl) {
    errEl.classList.remove("show");
  }
}

function clearInputErr(inputId) {
  const input = document.getElementById(inputId);

  if (input) {
    input.classList.remove("error");
  }
}

// =========================
// WINDOW LOAD
// =========================
window.onload = function () {

  setGreeting();

  const medInput = document.getElementById("med-pw-input");

  if (medInput) {
    medInput.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        checkMedPw();
      }
    });
  }

  const ordInput = document.getElementById("ord-pw-input");

  if (ordInput) {
    ordInput.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        checkOrdPw();
      }
    });
  }

  const regForm = document.getElementById("reg-form");

  if (regForm) {
    regForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Registration submitted successfully!");
      this.reset();
    });
  }

  const medForm = document.getElementById("med-form");

  if (medForm) {
    medForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Medicine added successfully!");
      this.reset();
    });
  }

  const ordForm = document.getElementById("ord-form");

  if (ordForm) {
    ordForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Order submitted successfully!");
      this.reset();
    });
  }

  const fbForm = document.getElementById("fb-form");

  if (fbForm) {
    fbForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const success = document.getElementById("fb-success");

      if (success) {
        success.classList.add("show");

        setTimeout(() => {
          success.classList.remove("show");
        }, 4000);
      }

      this.reset();
    });
  }
};