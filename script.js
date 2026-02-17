const terminal = document.getElementById("terminal");
const progressBar = document.getElementById("progressBar");
const btn = document.getElementById("actionBtn");
const userForm = document.getElementById("userForm");
const analyzeBtn = document.getElementById("analyzeBtn");

/* ---------------- URL Name ---------------- */
function getNameFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("name");
}

const victimName = getNameFromURL();

/* ---------------- Terminal Log ---------------- */
function addLog(text) {
  if (!terminal) return;
  const line = document.createElement("div");
  line.textContent = "> " + text;
  terminal.appendChild(line);
  terminal.scrollTop = terminal.scrollHeight;
}

/* ---------------- Loading Simulation ---------------- */
let progress = 0;

function simulateLoading() {
  if (!progressBar) return;

  const interval = setInterval(() => {
    progress += Math.random() * 15;

    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);

      addLog("SCAN COMPLETE.");
      if (victimName) {
        addLog("TARGET IDENTIFIED: " + victimName.toUpperCase());
      }

      if (userForm) userForm.classList.remove("hidden");
    }

    progressBar.style.width = progress + "%";
  }, 500);
}

/* ---------------- Analyze Human ---------------- */
if (analyzeBtn) {
  analyzeBtn.addEventListener("click", () => {
    const name = document.getElementById("humanName").value.trim();
    const secret = document.getElementById("humanSecret").value.trim();

    if (!name || !secret) {
      alert("Alien protocol requires full confession.");
      return;
    }

    userForm.classList.add("hidden");

    addLog("Analyzing human: " + name + "...");
    addLog("Secret recorded: " + secret.substring(0, 10) + "...");

    setTimeout(() => {
      const personalityTypes = [
        "CHAOTIC EARTHLING",
        "EMOTIONAL CYBORG",
        "SLEEP-DEPRIVED GENIUS",
        "GLITCHED HUMAN ENTITY"
      ];

      const type =
        personalityTypes[Math.floor(Math.random() * personalityTypes.length)];
      const danger = Math.floor(Math.random() * 100);

      addLog("ALIEN CLASSIFICATION: " + type);
      addLog("THREAT LEVEL: " + danger + "%");

      if (btn) btn.classList.remove("hidden");
    }, 2000);
  });
}

/* ---------------- Generate Alien ID ---------------- */
if (btn) {
  btn.addEventListener("click", () => {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }

    const name = document.getElementById("humanName").value;
    const id = "AX-" + Math.floor(Math.random() * 999999);

    const card = document.querySelector(".card");
    if (!card) return;

    card.innerHTML = `
      <h1>ALIEN IDENTIFICATION CARD 👽</h1>
      <div class="id-card">
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Alien ID:</strong> ${id}</p>
        <p><strong>Status:</strong> Integrated into Collective</p>
        <p><strong>Memory Backup:</strong> Completed</p>
      </div>
    `;
  });
}

/* ---------------- Matrix Rain ---------------- */
const canvas = document.getElementById("matrix");

if (canvas) {
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const letters = "ALIEN010101";
  const fontSize = 16;
  let columns = canvas.width / fontSize;
  let drops = Array(Math.floor(columns)).fill(1);

  function drawMatrix() {
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ffcc";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
      const text =
        letters[Math.floor(Math.random() * letters.length)];

      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      drops[i]++;
    }
  }

  setInterval(drawMatrix, 33);
}

/* ---------------- Mouse Glow ---------------- */
const glow = document.createElement("div");
glow.classList.add("cursor-glow");
document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

/* ---------------- Start ---------------- */
simulateLoading();
