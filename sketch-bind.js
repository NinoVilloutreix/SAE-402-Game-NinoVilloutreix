let bindFrames = [];
let bindIndex = 0;
let totalbindFrames = 6;
let bindPlaying = false;
let bindSound;

let bindX;
let bindY;

function updateBindPosition() {
  bindX = screenX / 2;
  bindY = screenY + screenY / 9;
}


// --- FRAMERATE INDÉPENDANT ---
let bindFPS = 25;
let bindFrameInterval = 1000 / bindFPS;
let lastBindFrameTime = 0;

function preloadBind() {
  for (let i = 1; i <= totalbindFrames; i++) {
    bindFrames.push(loadImage(`sprites/bind/bind-${i}.png`));
  }
  bindSound = loadSound('sounds/bind.wav');
}

function drawBind() {
  if (!bindPlaying) return;

  // Jouer le son au début
  if (bindIndex === 0) bindSound.play();

  // --- Contrôle du framerate ---
  let now = millis();
  if (now - lastBindFrameTime >= bindFrameInterval) {
    bindIndex++;
    lastBindFrameTime = now;
  }

  // Fin de l’animation
  if (bindIndex >= totalbindFrames) {
    bindPlaying = false;
    bindIndex = 0;
    return;
  }

  // Affichage
  let bindImg = bindFrames[bindIndex];
  if (!bindImg) return;

  image(bindImg, bindX, bindY - bindImg.height / 2);
}
