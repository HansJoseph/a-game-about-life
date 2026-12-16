const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const touchControls = document.querySelector("#touch-controls");
const welcomeScreen = document.querySelector("#welcome-screen");
const welcomeMessage = document.querySelector("#welcome-message");
const gameOverScreen = document.querySelector("#game-over-screen");
const gameOverMessage = document.querySelector("#game-over-message");
const gameOverContinue = document.querySelector("#game-over-continue");
const lessonScreen = document.querySelector("#lesson-screen");
const lessonMessage = document.querySelector("#lesson-message");
const startButton = document.querySelector("#start-button");
const lessonContinue = document.querySelector("#lesson-continue");
const completionScreen = document.querySelector("#completion-screen");
const completionMessage = document.querySelector("#completion-message");
const completionContinue = document.querySelector("#completion-continue");
const keys = new Set();
const touchPointers = new Map();
const revealedSpikes = [false, false, false];
const GAME_OVER_DELAY_MS = 800;
const SPIKE_DEATH_ANIMATION_SECONDS = 0.7;
const startMessages = [
  "Welcome to the game of life.",
  "Your goal is to get home without dying.",
  "Good luck!"
]
const deathMessages = [
  "You died.",
  "Permenantly.",
  "Game over.",
  "You'll never be getting back home."
];
const lessonMessages = [
  "This is what life would be like if we didn't have a Savior.",
  "Even the smallest mistake would mean GAME OVER. ",
  "Permenantly. ",
  "Thankfully, Heavenly Father knew we would make mistakes along the way",
  "so He sent His Son, Jesus Christ, to save us from sin. ",
  "Because of Him, every time we mess up (like dying in a video game) we can repent and retry. ",
  "This doesn't mean that we intentionally go mess up again in the same spot.",
  "Instead, it means that we keep trying to get better even when we do fail multiple times!",
  "Eventually, we grow and get better until, with His help, we can beat the game of life!",
  "Whenever you mess up, just choose to repent and get back on track! It's like being able to re-spawn in a video game.",
  "Now try the level again, this time any time you die you will re-spawn at the green check-point."
];
const completionMessages = [
  "Hooray! It took you a few tries, but you didn't give up and you made it home!",
  "God's promise is that if we follow Him, and keep trying and enduring to the end, that one day we will be able to live with Him and have Eternal Life"
];
let width, height, dpr;
let player, deathAnimation = null, gameStarted = false, retryMode = false, won = false;
let lessonIndex = 0, deathMessageIndex = 0, completionIndex = 0, startMessageIndex = 0;

function sizeCanvas() {
  dpr = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (!player) reset();
}

// Respawn the player at the beginning of the level
function reset() {
  const size = Math.min(30, Math.max(18, height * 0.04));
  player = { x: width * 0.04, y: height * 0.82 - size, size, vy: 0, grounded: true };
  won = false;
}

function startRun() {
  reset();
  clearInputs();
  gameStarted = true;
  canvas.hidden = false;
  touchControls.hidden = false;
  welcomeScreen.hidden = true;
  gameOverScreen.hidden = true;
  lessonScreen.hidden = true;
  completionScreen.hidden = true;
}

function startGame() {
  retryMode = false;
  revealedSpikes.fill(false);
  startRun();
}

function continueStartMessages() {
  startMessageIndex++;
  if (startMessageIndex < startMessages.length){
    showStartMessage();
    return;
  }
  startGame();
}

function showStartMessage(){
  if (startMessageIndex == startMessages.length - 1){
    startButton.textContent = "Start!";
  }
  welcomeMessage.textContent = startMessages[startMessageIndex];
}

function continueLesson() {
  lessonIndex++;
  if (lessonIndex < lessonMessages.length) {
    showLesson();
    return;
  }
  retryMode = true;
  startRun();
}

function showCompletionMessage() {
  completionMessage.textContent = completionMessages[completionIndex];
  completionScreen.hidden = false;
  completionContinue.focus();
}

function continueCompletion() {
  completionIndex++;
  if (completionIndex < completionMessages.length) {
    showCompletionMessage();
    return;
  }
  completionIndex = 0;
  retryMode = false;
  revealedSpikes.fill(false);
  gameStarted = false;
  won = false;
  completionScreen.hidden = true;
  canvas.hidden = true;
  welcomeScreen.hidden = false;
}

function showLesson() {
  lessonMessage.textContent = lessonMessages[lessonIndex];
  lessonScreen.hidden = false;
  lessonContinue.focus();
}

function continueDeathMessages() {
  deathMessageIndex++;
  if (deathMessageIndex < deathMessages.length) {
    showDeathMessage();
    return;
  }
  gameOverScreen.hidden = true;
  lessonIndex = 0;
  showLesson();
}

function showDeathMessage() {
  gameOverMessage.textContent = deathMessages[deathMessageIndex];
  gameOverScreen.hidden = false;
  gameOverContinue.focus();
}

function die(spikeIndex = -1) {
  if (spikeIndex >= 0) revealedSpikes[spikeIndex] = true;
  clearInputs();
  touchControls.hidden = true;
  if (spikeIndex >= 0) {
    const size = player.size;
    const fragments = [];
    const fragmentSize = Math.max(3, size * 0.16);
    const columns = 4;
    const rows = 4;
    // Divide the player into a 4x4 grid of fragments and
    // give each fragment a random velocity away 
    // from the center of the player
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        // atan2(y, x) gives the angle of the vector (x,y).
        // It accounts for the signs of x and y, so it works for all quadrants.
        // (row - 1) / 2 is the index of the center row (1.5)
        // (column - 1) / 2 is the index of the center column (1.5)
        // Subtracting these from the row and column gives the vector
        // from the center of the player to the fragment.
        // Then adding a random value between -0.25 and 0.25 radians
        // gives a random angle away from the center, making the burst 
        // of fragments look more natural (less radial).
        const angle = Math.atan2(row - (rows - 1) / 2, column - (columns - 1) / 2) + (Math.random() - 0.5) * 0.5;
        // Random speed proportional to player size, between
        // 2.5 and 6.0 times the player size per second
        const speed = size * (2.5 + (Math.random() * 3.5));
        fragments.push({
          x: player.x + column * size / columns,
          y: player.y + row * size / rows,
          size: fragmentSize,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed
        });
      }
    }
    deathAnimation = { elapsed: 0, fragments };
    gameStarted = false;
    return;
  }
  finishDeath();
}

function finishDeath(afterAnimation = false) {
  deathAnimation = null;
  if (retryMode) {
    reset();
    gameStarted = true;
    touchControls.hidden = false;
  } else {
    gameStarted = false;
    deathMessageIndex = 0;
    if (afterAnimation) showDeathMessage();
    else setTimeout(showDeathMessage, GAME_OVER_DELAY_MS);
  }
}

function platforms() {
  const tileSize = player.size;
  // First and last platform (row of squares) will be as long
  // as it needs to be to reach the end of the screen. The middle
  // platforms are only 4 squares wide.
  const rows = [
    [0, 0.82, Math.max(1, Math.floor(width * 0.23 / tileSize))],
    [0.30, 0.70, 4],
    [0.51, 0.58, 4],
    [0.73, 0.69, 4],
    [0.88, 0.82, Math.max(1, Math.floor(width * 0.12 / tileSize))]
  ];
  return rows.flatMap(([x, y, count], row) => {
    const startX = Math.round(x * width / tileSize) * tileSize;
    return Array.from({ length: count }, (_, column) => ({
      x: startX + column * tileSize,
      y: y * height,
      w: tileSize,
      h: tileSize,
      spikeIndex: row === 1 && column === 0 ? 0 :
        row === 2 && column === 2 ? 1 :
        row === 3 && column === 2 ? 2 : -1
    }));
  });
}

function onKeyDown(event) {
  if (["ArrowLeft", "ArrowRight", "ArrowUp"].includes(event.key)) event.preventDefault();
  if (!gameStarted) return;
  keys.add(event.key);
  if (event.key === "ArrowUp") jump();
}

function jump() {
  if (gameStarted && player.grounded && !won) {
    player.vy = -height * 1.08;
    player.grounded = false;
  }
}

function clearInputs() {
  keys.clear();
  touchPointers.clear();
}

function onTouchControlDown(event) {
  event.preventDefault();
  if (!gameStarted) return;
  const control = event.currentTarget.dataset.control;
  touchPointers.set(event.pointerId, control);
  event.currentTarget.setPointerCapture(event.pointerId);
  if (control === "ArrowUp") jump();
}

function onTouchControlEnd(event) {
  touchPointers.delete(event.pointerId);
}

function isPressed(key) {
  return keys.has(key) || [...touchPointers.values()].includes(key);
}

startButton.addEventListener("click", continueStartMessages);
gameOverContinue.addEventListener("click", continueDeathMessages);
lessonContinue.addEventListener("click", continueLesson);
completionContinue.addEventListener("click", continueCompletion);
window.addEventListener("keydown", onKeyDown);
window.addEventListener("keyup", event => keys.delete(event.key));
window.addEventListener("blur", clearInputs);
document.querySelectorAll(".touch-control").forEach(control => {
  control.addEventListener("pointerdown", onTouchControlDown);
  control.addEventListener("pointerup", onTouchControlEnd);
  control.addEventListener("pointercancel", onTouchControlEnd);
  control.addEventListener("lostpointercapture", onTouchControlEnd);
});
window.addEventListener("resize", sizeCanvas);

// Main game loop
let last = 0;
function frame(time) {
  const dt = Math.min((time - last) / 1000 || 0, 0.03);
  last = time;
  update(dt);
  draw();
  requestAnimationFrame(frame); // recursively sets the next frame
}

function update(dt) {
  if (deathAnimation) {
    deathAnimation.elapsed += dt;
    for (const fragment of deathAnimation.fragments) {
      fragment.vy += height * 2.6 * dt; // gravity for fragments
      fragment.x += fragment.vx * dt;
      fragment.y += fragment.vy * dt;
    }
    if (deathAnimation.elapsed >= SPIKE_DEATH_ANIMATION_SECONDS) finishDeath(true);
    return;
  }
  if (!gameStarted || won) return;
  const speed = width * 0.32;
  if (isPressed("ArrowLeft")) player.x -= speed * dt;
  if (isPressed("ArrowRight")) player.x += speed * dt;
  player.x = Math.max(0, Math.min(width - player.size, player.x));

  const oldBottom = player.y + player.size;
  player.vy += height * 2.6 * dt;
  player.y += player.vy * dt;
  player.grounded = false;

  const levelPlatforms = platforms();
  for (const tile of levelPlatforms) {
    if (tile.spikeIndex >= 0 && player.x + player.size > tile.x && player.x < tile.x + tile.w &&
        player.y + player.size > tile.y - tile.h && player.y < tile.y) {
      die(tile.spikeIndex);
      return;
    }
  }

  for (const p of levelPlatforms) {
    if (player.vy >= 0 && oldBottom <= p.y && player.y + player.size >= p.y &&
        player.x + player.size > p.x && player.x < p.x + p.w) {
      player.y = p.y - player.size;
      player.vy = 0;
      player.grounded = true;
    }
  }

  if (player.y > height) die();
  if (player.grounded && player.x + player.size > width * 0.93 && player.y + player.size > height * 0.80) {
    won = true;
    gameStarted = false;
    clearInputs();
    touchControls.hidden = true;
    completionIndex = 0;
    showCompletionMessage();
  }
}

function draw() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#c9e8f5";
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(width * 0.18, height * 0.15, height * 0.055, 0, Math.PI * 2);
  ctx.arc(width * 0.22, height * 0.15, height * 0.07, 0, Math.PI * 2);
  ctx.arc(width * 0.26, height * 0.15, height * 0.05, 0, Math.PI * 2);
  ctx.fill();

  for (const p of platforms()) {
    ctx.fillStyle = "#397c54";
    ctx.fillRect(p.x, p.y, p.w, p.h);
    if (p.spikeIndex >= 0) {
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(p.x + 0.75, p.y + 0.75, p.w - 1.5, p.h - 1.5);
      if (revealedSpikes[p.spikeIndex]) {
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.w / 2, p.y - p.h);
        ctx.lineTo(p.x + p.w, p.y);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  if (retryMode) drawCheckpoint();

  const houseX = width * 0.93;
  const houseY = height * 0.82;
  const houseSize = Math.min(48, height * 0.09);
  ctx.fillStyle = "#f6c85f";
  ctx.fillRect(houseX, houseY - houseSize * 0.62, houseSize, houseSize * 0.62);
  ctx.fillStyle = "#b95745";
  ctx.beginPath();
  ctx.moveTo(houseX - 5, houseY - houseSize * 0.62);
  ctx.lineTo(houseX + houseSize / 2, houseY - houseSize * 1.18);
  ctx.lineTo(houseX + houseSize + 5, houseY - houseSize * 0.62);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#744832";
  ctx.fillRect(houseX + houseSize * 0.38, houseY - houseSize * 0.32, houseSize * 0.23, houseSize * 0.32);

  if (deathAnimation) {
    ctx.fillStyle = "#5742a8";
    for (const fragment of deathAnimation.fragments) {
      ctx.fillRect(fragment.x, fragment.y, fragment.size, fragment.size);
    }
  } else {
    ctx.fillStyle = "#5742a8";
    ctx.fillRect(player.x, player.y, player.size, player.size);
  }
  ctx.fillStyle = "#243445";
  ctx.font = "600 18px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("GET HOME", 24, 36);

}

function drawCheckpoint() {
  const tile = platforms()[0];
  ctx.fillStyle = "#22c55e";
  ctx.fillRect(tile.x, tile.y, tile.w, tile.h);
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = Math.max(2, player.size * 0.08);
  ctx.beginPath();
  ctx.moveTo(tile.x + player.size * 0.22, tile.y + player.size * 0.52);
  ctx.lineTo(tile.x + player.size * 0.43, tile.y + player.size * 0.72);
  ctx.lineTo(tile.x + player.size * 0.80, tile.y + player.size * 0.30);
  ctx.stroke();
}

sizeCanvas();
requestAnimationFrame(frame);
