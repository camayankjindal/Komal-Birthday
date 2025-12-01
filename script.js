/* ======================================================
LOADING SCREEN
====================================================== */
window.addEventListener("load", () => {
  setTimeout(() => {
    const load = document.getElementById("loadingScreen");
    if (load) load.style.display = "none";
  }, 2200);
});

/* ======================================================
MUSIC TOGGLE
====================================================== */
const bgMusic = document.getElementById("bgMusic");
const playBtn = document.getElementById("playMusic");
let isPlaying = false;

if (playBtn && bgMusic) {
  playBtn.onclick = () => {
    if (!isPlaying) {
      bgMusic.play();
      isPlaying = true;
      playBtn.textContent = "⏸ Pause Song";
    } else {
      bgMusic.pause();
      isPlaying = false;
      playBtn.textContent = "🎵 Play Our Song";
    }
  };
}

/* ======================================================
START MAGIC → SCROLL TO CAKE
====================================================== */
const startMagicBtn = document.getElementById("startMagic");
if (startMagicBtn) {
  startMagicBtn.onclick = () => {
    const cakeSection = document.getElementById("cake");
    if (cakeSection) {
      cakeSection.scrollIntoView({
        behavior: "smooth"
      });
    }
  };
}

/* ======================================================
LOVE LETTER TYPEWRITER (SMOOTH)
====================================================== */
const letterEl = document.getElementById("letterText");
if (letterEl) {
  const fullLetter = letterEl.textContent.trim();
  letterEl.textContent = "";

  let index = 0;
  function typeLetter() {
    if (index < fullLetter.length) {
      letterEl.textContent += fullLetter[index++];
      setTimeout(typeLetter, 35);
    }
  }
  setTimeout(typeLetter, 700);
}

/* ======================================================
PUZZLE (ROTATE TILES ONLY)
====================================================== */
const puzzle = document.getElementById("rotatePuzzle");
const puzzleMsg = document.getElementById("puzzleCompleteMsg");

let tileOrder = [...Array(9).keys()];
let rotations = Array(9).fill(0);

// randomize initial rotations so puzzle starts scrambled
for (let i = 0; i < rotations.length; i++) {
  const options = [0, 90, 180, 270];
  rotations[i] = options[Math.floor(Math.random() * options.length)];
}
// ensure not all zero
if (rotations.every(r => r === 0)) {
  rotations[0] = 90;
}

function renderPuzzle() {
  if (!puzzle) return;
  puzzle.innerHTML = "";
  tileOrder.forEach((piece, i) => {
    let tile = document.createElement("div");
    tile.className = "puzzle-tile";

    const row = Math.floor(piece / 3);
    const col = piece % 3;

    tile.style.backgroundImage = "url('assets/us-5.jpg')";
    tile.style.backgroundPosition = `-${col * 100}px -${row * 100}px`;
    tile.style.transform = `rotate(${rotations[i]}deg)`;

    tile.onclick = () => {
      rotations[i] = (rotations[i] + 90) % 360;
      renderPuzzle();
      checkPuzzleSolved();
    };

    puzzle.appendChild(tile);
  });
}

function checkPuzzleSolved() {
  const solved = rotations.every(r => r % 360 === 0);
  if (solved) {
    showPuzzleHeart();
  } else if (puzzleMsg) {
    puzzleMsg.textContent = "";
  }
}

function showPuzzleHeart() {
  if (!puzzleMsg) return;
  puzzleMsg.innerHTML = `
  <div style="animation:fadeIn 0.5s; margin-top:10px;">
    <div style="
      width:70px;
      height:70px;
      margin:0 auto;
      background:linear-gradient(135deg,#ff6da7,#b16dff);
      clip-path:path('M24 4 C 0 4, 0 28, 24 44 C 48 28, 48 4, 24 4 Z');
      animation: heartbeat 1.4s infinite;
    "></div>
    <p style="margin-top:6px;">You completed our picture, my love ❤️</p>
  </div>
  `;
}

renderPuzzle();

/* ======================================================
GAME TAB SWITCHER
====================================================== */
function switchTab(id) {
  document.querySelectorAll(".game-tab").forEach(tab => {
    tab.style.display = "none";
  });
  const el = document.getElementById(id);
  if (el) el.style.display = "block";
}
// default tab
switchTab("gameA");

/* ======================================================
GAME A — Catch Hearts (slower & stops at 7)
====================================================== */
const area = document.getElementById("heartGameArea");
let heartScore = 0;
let heartInterval = null;

function endHeartGame() {
  if (heartInterval) {
    clearInterval(heartInterval);
    heartInterval = null;
  }
  if (area) {
    Array.from(area.children).forEach(el => el.remove());
  }
  const msg = document.getElementById("heartGameMsg");
  if (msg) {
    msg.textContent = "You caught Mayank's heart 💘 Happy Birthday!";
  }
}

function startHearts() {
  if (!area) return;
  const FALL_TIME = 4500;
  const INTERVAL = 1500;

  heartInterval = setInterval(() => {
    if (heartScore >= 7) {
      endHeartGame();
      return;
    }

    const h = document.createElement("div");
    h.textContent = "❤️";
    h.style.position = "absolute";
    h.style.left = Math.random() * 85 + "%";
    h.style.top = "-30px";
    h.style.fontSize = "32px";
    h.style.cursor = "pointer";
    h.style.transition = `top ${FALL_TIME}ms linear`;
    area.appendChild(h);

    setTimeout(() => {
      h.style.top = "260px";
    }, 50);

    h.addEventListener("click", () => {
      if (heartScore >= 7) return;
      heartScore++;
      const scoreEl = document.getElementById("heartScore");
      if (scoreEl) scoreEl.textContent = heartScore.toString();
      if (h.parentNode) h.parentNode.removeChild(h);
      if (heartScore >= 7) {
        endHeartGame();
      }
    }, { once: true });

    setTimeout(() => {
      if (h.parentNode) h.parentNode.removeChild(h);
    }, FALL_TIME + 400);

  }, INTERVAL);
}
startHearts();

/* ======================================================
GAME B — Hidden Boxes
====================================================== */
const hiddenGrid = document.getElementById("hiddenGrid");
const hiddenMsg = document.getElementById("hiddenMessage");

const hiddenTexts = [
  "You’re my peace 💗",
  "You make me smile 💕",
  "I choose you ❤️",
  "You’re special to me ✨",
  "You’re my comfort 🤍",
  "You matter to me 💞",
  "Your smile = my joy 😊",
  "You’re my favourite 🫶",
  "I love you Komal ❤️"
];

if (hiddenGrid) {
  hiddenTexts.forEach(text => {
    let box = document.createElement("div");
    box.className = "hidden-box";
    box.textContent = "💌";

    box.onclick = () => {
      box.textContent = text;
      box.style.background = "#ffcdeb";
    };

    hiddenGrid.appendChild(box);
  });
}

/* ======================================================
GAME C — Love Maze with walls & trail
====================================================== */
const maze = document.getElementById("mazeCanvas");
const mazeMsg = document.getElementById("mazeMsg");

const mazeGrid = [
  [0,0,0,1,0,0,0,1,0,0],
  [1,1,0,1,0,1,0,1,0,1],
  [0,0,0,0,0,1,0,0,0,0],
  [0,1,1,1,0,1,1,1,1,0],
  [0,0,0,1,0,0,0,0,1,0],
  [1,1,0,1,1,1,0,1,1,0],
  [0,0,0,0,0,0,0,1,0,0],
  [0,1,1,1,1,1,0,1,0,1],
  [0,0,0,0,0,0,0,0,0,0],
  [1,1,1,1,1,1,1,1,0,0]
];

const cellSize = 30;
let playerCell = { r: 0, c: 0 };
const goalCell = { r: 9, c: 9 };
let pathTrail = [{ r: 0, c: 0 }];

if (maze && maze.getContext) {
  const ctx = maze.getContext("2d");

  function drawMaze() {
    ctx.clearRect(0, 0, 300, 300);

    // cells
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 10; c++) {
        const x = c * cellSize;
        const y = r * cellSize;
        ctx.fillStyle = mazeGrid[r][c] === 1 ? "#f3ddff" : "#ffffff";
        ctx.fillRect(x, y, cellSize, cellSize);
      }
    }

    // grid lines
    ctx.strokeStyle = "#f5c6ff";
    for (let i = 0; i <= 10; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, 300);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(300, i * cellSize);
      ctx.stroke();
    }

    // path trail (line)
    if (pathTrail.length > 1) {
      ctx.strokeStyle = "#ff6da7";
      ctx.lineWidth = 3;
      ctx.beginPath();
      pathTrail.forEach((cell, index) => {
        const cx = cell.c * cellSize + cellSize / 2;
        const cy = cell.r * cellSize + cellSize / 2;
        if (index === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      });
      ctx.stroke();
      ctx.lineWidth = 1;
    }

    // goal heart
    ctx.font = "24px Arial";
    ctx.fillStyle = "#ff4b8b";
    ctx.fillText("❤️", goalCell.c * cellSize + 4, goalCell.r * cellSize + 24);

    // player square
    ctx.fillStyle = "#ff6da7";
    ctx.fillRect(
      playerCell.c * cellSize + 4,
      playerCell.r * cellSize + 4,
      cellSize - 8,
      cellSize - 8
    );
  }

  function tryMove(dir) {
    let { r, c } = playerCell;
    if (dir === "up") r--;
    if (dir === "down") r++;
    if (dir === "left") c--;
    if (dir === "right") c++;

    if (r < 0 || c < 0 || r >= 10 || c >= 10) return;
    if (mazeGrid[r][c] === 1) return;

    playerCell = { r, c };
    pathTrail.push({ r, c });
    drawMaze();

    if (playerCell.r === goalCell.r && playerCell.c === goalCell.c) {
      if (mazeMsg) {
        mazeMsg.textContent = "You reached Mayank's heart 💖 Happy Birthday!";
      }
    } else if (mazeMsg) {
      mazeMsg.textContent = "";
    }
  }

  function handleKey(e) {
    if (e.key === "ArrowUp") tryMove("up");
    if (e.key === "ArrowDown") tryMove("down");
    if (e.key === "ArrowLeft") tryMove("left");
    if (e.key === "ArrowRight") tryMove("right");
  }

  window.mazeMove = function(dir) {
    tryMove(dir);
  };

  drawMaze();
  window.addEventListener("keydown", handleKey);
} else {
  window.mazeMove = function() {};
}

/* ======================================================
DIGITAL GIFT
====================================================== */
const giftBox = document.getElementById("giftBox");
const giftText = document.getElementById("giftText");

if (giftBox) {
  giftBox.onclick = () => {
    giftBox.classList.add("open");
    const ring = giftBox.querySelector(".gift-ring");
    if (ring) {
      ring.classList.add("show");
    }
    if (giftText) {
      giftText.style.display = "block";
      giftText.textContent = "Marry me 💍";
    }
  };
}

/* ======================================================
100 REASONS
====================================================== */
const reasons = [
  "Your smile heals me.",
  "You make me feel chosen.",
  "You listen to me.",
  "You care deeply.",
  "You soften my worst days.",
  "You understand my silence.",
  "You make me better.",
  "You’re my comfort.",
  "You’re genuinely kind.",
  "You’re mine. ❤️"
];

while (reasons.length < 100) {
  reasons.push("I love you more than words can hold ❤️");
}

let rIndex = 0;
const reasonBox = document.getElementById("reasonBox");

function showReason() {
  if (reasonBox) {
    reasonBox.textContent = reasons[rIndex];
  }
}

const nextReasonBtn = document.getElementById("nextReason");
const prevReasonBtn = document.getElementById("prevReason");

if (nextReasonBtn) {
  nextReasonBtn.onclick = () => {
    rIndex = (rIndex + 1) % reasons.length;
    showReason();
  };
}
if (prevReasonBtn) {
  prevReasonBtn.onclick = () => {
    rIndex = (rIndex - 1 + reasons.length) % reasons.length;
    showReason();
  };
}

showReason();

/* ======================================================
FINALE — Envelope → Heart → Message + extra magic
====================================================== */
const openEnv = document.getElementById("openEnvelope");
const finalHeart = document.getElementById("finalHeart");
const finalMsg = document.getElementById("finalMsg");
const finalEnvelope = document.getElementById("finalEnvelope");
const finalExtra = document.getElementById("finalExtra");

function createFloatingHeartsFinale() {
  const container = document.querySelector(".final-card");
  if (!container) return;

  const emojis = ["❤️", "💖", "💕", "💘"];
  for (let i = 0; i < 12; i++) {
    const span = document.createElement("span");
    span.className = "floating-heart-final";
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.left = Math.random() * 90 + "%";
    span.style.animationDelay = (Math.random() * 2).toFixed(2) + "s";
    span.style.animationDuration = (3 + Math.random() * 2).toFixed(2) + "s";
    container.appendChild(span);

    setTimeout(() => {
      if (span.parentNode) span.parentNode.removeChild(span);
    }, 6000);
  }
}

if (openEnv) {
  openEnv.onclick = () => {
    // prevent spamming
    openEnv.disabled = true;

    // animate envelope flap
    if (finalEnvelope) {
      const shape = finalEnvelope.querySelector(".envelope-shape");
      if (shape) {
        shape.classList.add("open");
      }
    }
    // show heart + message
    if (finalHeart) finalHeart.classList.add("show");
    setTimeout(() => {
      if (finalMsg) finalMsg.classList.add("show");
    }, 500);

    setTimeout(() => {
      if (finalExtra) finalExtra.classList.add("show");
    }, 900);

    createFloatingHeartsFinale();
  };
}

/* ======================================================
BACK TO TOP
====================================================== */
const backToTopBtn = document.getElementById("backToTop");
if (backToTopBtn) {
  backToTopBtn.onclick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
}

/* create global floating hearts */
const gh=document.querySelector('.global-hearts');
if(gh){
  const emojis=["❤️","💖","💕","💘","💗"];
  for(let i=0;i<20;i++){
    const s=document.createElement('span');
    s.textContent=emojis[Math.floor(Math.random()*emojis.length)];
    s.style.left=Math.random()*100+'%';
    s.style.animationDelay=(Math.random()*5)+'s';
    s.style.animationDuration=(5+Math.random()*3)+'s';
    gh.appendChild(s);
  }
}
