let hornetFrames = [];
let hornetIndex = 0;
let totalhornetFrames = 4;
let hornetDirection = 1;

// la frameraaate
let hornetFPS = 10;
let hornetFrameInterval = 1000 / hornetFPS;
let lastHornetFrameTime = 0;

function preloadHornet() {
  for (let i = 1; i <= totalhornetFrames; i++) {
    hornetFrames.push(loadImage(`sprites/hornet/weave-${i}.png`));
  }
}

function drawHornet() {
  let now = millis();


  if (now - lastHornetFrameTime >= hornetFrameInterval) {
    hornetIndex += hornetDirection;

    if (hornetIndex === totalhornetFrames - 1 || hornetIndex === 0) {
      hornetDirection *= -1;
    }

    lastHornetFrameTime = now;
  }

  let hornetImg = hornetFrames[hornetIndex];
  let hornetX = screenX / 2;
  let hornetY = screenY / 1.225;

  // Invincibilité
  if (invincible) {
    let elapsed = now - invincibleStart;

    if (elapsed > invincibleDuration) {
      invincible = false;
    } else {

      if (floor(elapsed / 100) % 2 === 0) {
        return;
      }
    }
  }

  image(hornetImg, hornetX, hornetY - hornetImg.height / 2);
}
