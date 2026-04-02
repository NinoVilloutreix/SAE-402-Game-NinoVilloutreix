let silkFrames = [];
let silkIndex = 0;
let totalSilkFrames = 6;
let silkDirection = 1;

// --- FRAMERATE INDÉPENDANT ---
let silkFPS = 15;
let silkFrameInterval = 1000 / silkFPS;
let lastSilkFrameTime = 0;

function preloadSilk() {
  for (let i = 1; i <= totalSilkFrames; i++) {
    silkFrames.push(loadImage(`sprites/sew/whip-${i}.png`));
  }
}

function drawSilk() {
  if (!timerActive) return;

  let now = millis();

  // --- Ne changer de frame que si assez de temps est passé ---
  if (now - lastSilkFrameTime >= silkFrameInterval) {
    silkIndex += silkDirection;

    // Animation ping‑pong
    if (silkIndex === totalSilkFrames - 1 || silkIndex === 0) {
      silkDirection *= -1;
    }

    lastSilkFrameTime = now;
  }

  // --- Affichage ---
  let silkImg = silkFrames[silkIndex];
  if (!silkImg) return;

  let silkX = screenX / 2;
  let silkY = screenY / 1.25;

  image(silkImg, silkX, silkY - silkImg.height / 2);
}
