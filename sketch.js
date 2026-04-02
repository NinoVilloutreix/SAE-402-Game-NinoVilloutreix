let gameStarted = false;
let lastCheckTime = 0;
let checkInterval = 1000;
let silkChance = 0.5;

screenX = 960;
screenY = 540;


function preload() {
  preloadSilk();
  preloadHornet();
  preloadHearts();
  preloadBg();
  preloadBind();
  preloadBells();
  preloadTimer();
  preloadMusic();
  preloadHitSound();
}


function setup() {
  // screenX = windowWidth;
  updateCanvasSize();
  updateBindPosition();
  createCanvas(screenX, screenY);
  frameRate(60);
  imageMode(CENTER);
  setupBells();

  playMusic();
  playAmbiance();
}


function draw() {

  if (!gameStarted) {
    drawStartScreen();
    return; // On ne dessine rien d’autre tant que le jeu n’a pas commencé
  }

  drawBg();
  drawHornet();
  drawCoolDown();

  drawHeartsEmpty();
  drawHearts();
  drawBind();
  drawParticles();




  if (millis() - lastCheckTime > checkInterval) {
    lastCheckTime = millis();
    console.log("1 seconde!");

    if (cooldownActive && millis() - cooldownStart >= cooldownDuration) {
      cooldownActive = false;
      console.log("Cooldown terminé");
    }

    if (!timerActive && !cooldownActive) {
      if (random() < silkChance) {
        silkIndex = 0;
        silkDirection = 1;
        startTimer();

        activeBell = floor(random(bells.length));

        timerActive = true;
        bellProgress = 1;
      }
    }
  }



  // --- Gestion du son bindloopSound ---
  if (timerActive && !wasTimerActive) {
    bindloopSound.loop();   // démarre une seule fois
  }

  if (!timerActive && wasTimerActive) {
    bindloopSound.stop();   // s'arrête immédiatement
  }

  wasTimerActive = timerActive;


  if (timerActive == true) { // LANCEMENT
    drawTimer();
    drawSilk();
    drawBell();
  }

  if (gameOver) {
    drawGameOverScreen();
    return; // on ne dessine rien d'autre
  }
  if (gameWin) {
    drawGameWinScreen();
    return; // on ne dessine rien d'autre
  }


}

function windowResized() {
  updateCanvasSize();
  resizeCanvas(screenX, screenY);

  setupBells();
  updateBindPosition();   // ⭐ repositionne bind après resize
}

