const terminal = document.getElementById("terminal");
const progressBar = document.getElementById("progressBar");
const btn = document.getElementById("actionBtn");

let progress = 0;

const logs = [
  "Connecting to Galactic Core...",
  "Encrypting Signal...",
  "Bypassing Human Firewall...",
  "Extracting Brain Data...",
  "Finalizing Scan..."
];

function addLog(text) {
  const line = document.createElement("div");
  line.textContent = "> " + text;
  terminal.appendChild(line);
  terminal.scrollTop = terminal.scrollHeight;
}

function simulateLoading() {
  const interval = setInterval(() => {
    progress += Math.random() * 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      addLog("Scan Complete.");
      btn.classList.remove("hidden");
    }
    progressBar.style.width = progress + "%";

    if (logs.length > 0 && Math.random() > 0.7) {
      addLog(logs.shift());
    }

  }, 500);
}

btn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="color:#00ffcc; text-align:center;">
      <h1 style="font-size:40px;">WELCOME TO THE ALIEN COLLECTIVE 👽</h1>
      <p>You are now permanently monitored.</p>
    </div>
  `;
});

simulateLoading();
