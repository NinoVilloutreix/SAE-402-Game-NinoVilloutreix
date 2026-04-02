let timerStart = 0;
let timerActive = false;
let wasTimerActive = false;
let timerDuration = 4000;

let cooldownStart = 0;
let cooldownActive = false;
let cooldownDuration = 4000;
let bindloopSound;

function preloadTimer() {
  bindloopSound = loadSound('sounds/bindloop.wav');
}

function startCoolDown() {
  cooldownStart = millis();
}

function startTimer() {
  timerStart = millis();
}


function drawCoolDown() {
  if (!cooldownActive) return;
  if (gameStarted) {
    let elapsed = millis() - cooldownStart;

    if (elapsed < cooldownDuration) {
      // text("RECHARGE...", 20, 20);
    }
  }


}


function drawTimer() {
  let elapsed = millis() - timerStart;

  bellProgress = 1 - (elapsed / timerDuration);
  bellProgress = constrain(bellProgress, 0, 1);

  if (elapsed >= timerDuration) {
    console.log("Raté !");
    decreaseLife();
    timerActive = false;
    silkActive = false;

    cooldownActive = true;
    startCoolDown();
  }
}


