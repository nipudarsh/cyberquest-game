let username = "";
let xp = 0;
let currentMission = 0;
let timer = 60;
let timerInterval = null;

const missions = [
  {
    title: "Mission 1: Password Audit",
    task: "Type command: checkpass",
    answer: "checkpass",
    reward: 10,
    hint: "Hint: password auditing command is 'checkpass'"
  },
  {
    title: "Mission 2: Phishing Detection",
    task: "Type command: phishing",
    answer: "phishing",
    reward: 15,
    hint: "Hint: type 'phishing' to analyze suspicious emails"
  },
  {
    title: "Mission 3: SQL Injection Defense",
    task: "Type command: sqlscan",
    answer: "sqlscan",
    reward: 15,
    hint: "Hint: type 'sqlscan' to detect SQL injection payloads"
  },
  {
    title: "Mission 4: Port Scan Simulation",
    task: "Type command: nmap",
    answer: "nmap",
    reward: 20,
    hint: "Hint: most common scanner tool is 'nmap'"
  },
  {
    title: "Mission 5: Final Firewall Lockdown",
    task: "Type command: firewall",
    answer: "firewall",
    reward: 25,
    hint: "Hint: type 'firewall' to lock down the system"
  }
];

function showSection(id) {
  document.querySelectorAll(".card").forEach(card => card.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function login() {
  const input = document.getElementById("usernameInput").value.trim();
  const msg = document.getElementById("loginMsg");

  if (input.length < 3) {
    msg.innerHTML = "❌ Agent name must be at least 3 characters.";
    return;
  }

  username = input;
  localStorage.setItem("cyberquest_user", username);

  document.getElementById("agentName").innerHTML = username;
  msg.innerHTML = "";

  goDashboard();
}

function logout() {
  localStorage.removeItem("cyberquest_user");
  username = "";
  xp = 0;
  stopTimer();
  showSection("login");
}

function goDashboard() {
  stopTimer();
  updateStats();
  showSection("dashboard");
}

function updateStats() {
  document.getElementById("xpValue").innerHTML = xp;
  document.getElementById("rankValue").innerHTML = getRank(xp);
  document.getElementById("timerValue").innerHTML = timer;
}

function getRank(xpValue) {
  if (xpValue >= 70) return "Elite Defender";
  if (xpValue >= 40) return "Cyber Analyst";
  if (xpValue >= 20) return "Junior Hacker";
  return "Rookie";
}

function startLevel(level) {
  xp = 0;
  timer = 60;
  currentMission = 0;

  showSection("terminal");
  document.getElementById("terminalOutput").innerHTML = "";
  document.getElementById("terminalHint").innerHTML = "";

  startTimer();
  loadMission();
}

function startTimer() {
  stopTimer();
  timerInterval = setInterval(() => {
    timer--;
    document.getElementById("timerValue").innerHTML = timer;

    if (timer <= 0) {
      stopTimer();
      endGame();
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function loadMission() {
  const mission = missions[currentMission];
  const terminal = document.getElementById("terminalOutput");

  terminal.innerHTML += `\n>>> ${mission.title}\n`;
  terminal.innerHTML += `${mission.task}\n`;
  terminal.scrollTop = terminal.scrollHeight;

  document.getElementById("terminalHint").innerHTML = mission.hint;
}

function handleCommand() {
  const input = document.getElementById("terminalInput");
  const cmd = input.value.trim().toLowerCase();
  input.value = "";

  const terminal = document.getElementById("terminalOutput");
  terminal.innerHTML += `\n$ ${cmd}\n`;

  const mission = missions[currentMission];

  if (cmd === mission.answer) {
    xp += mission.reward;
    terminal.innerHTML += `✅ Success! +${mission.reward} XP\n`;
    document.getElementById("nextBtn").classList.remove("hidden");
  } else {
    terminal.innerHTML += "❌ Command failed. Try again.\n";
  }

  updateStats();
  terminal.scrollTop = terminal.scrollHeight;
}

function nextMission() {
  document.getElementById("nextBtn").classList.add("hidden");
  currentMission++;

  if (currentMission >= missions.length) {
    endGame();
  } else {
    loadMission();
  }
}

function endGame() {
  stopTimer();
  showSection("final");

  document.getElementById("finalXP").innerHTML = `Final XP: ${xp}`;
  document.getElementById("finalRank").innerHTML = `Rank: ${getRank(xp)}`;
}

function saveScore() {
  let leaderboard = JSON.parse(localStorage.getItem("cyberquest_leaderboard")) || [];

  leaderboard.push({
    name: username,
    xp: xp,
    date: new Date().toLocaleString()
  });

  leaderboard.sort((a, b) => b.xp - a.xp);
  leaderboard = leaderboard.slice(0, 10);

  localStorage.setItem("cyberquest_leaderboard", JSON.stringify(leaderboard));

  alert("✅ Score saved successfully!");
}

function showLeaderboard() {
  showSection("leaderboard");

  const list = document.getElementById("leaderboardList");
  list.innerHTML = "";

  const leaderboard = JSON.parse(localStorage.getItem("cyberquest_leaderboard")) || [];

  if (leaderboard.length === 0) {
    list.innerHTML = "<li>No scores yet.</li>";
    return;
  }

  leaderboard.forEach((entry, index) => {
    const li = document.createElement("li");
    li.innerHTML = `#${index + 1} - ${entry.name} | XP: ${entry.xp} | ${entry.date}`;
    list.appendChild(li);
  });
}

/* Auto login if user exists */
window.onload = function () {
  const savedUser = localStorage.getItem("cyberquest_user");
  if (savedUser) {
    username = savedUser;
    document.getElementById("agentName").innerHTML = username;
    goDashboard();
  }
};
