let win = 0;
let bells = [];
let activeBell = -1; // index de la cloche active
let gameWin = false;
let bellProgress = 1;

function preloadBells() {
  bell = loadImage("./sprites/bell/bell.png")
}

function setupBells() {
  bells = [
    { x: screenX / 2, y: screenY / 3 },
    { x: screenX / 4, y: screenY / 2 },
    { x: 3 * screenX / 4, y: screenY / 2 },
    { x: screenX / 3, y: 2 * screenY / 3 },
    { x: 2 * screenX / 3, y: 2 * screenY / 3 }
  ];
}

function drawBell() {
  if (activeBell === -1) return;

  let b = bells[activeBell];
  fill(255);
  arc(
    b.x, b.y,
    120, 120,
    -HALF_PI,
    -HALF_PI + TWO_PI * bellProgress,
    // console.log("Je suis l'arc: " + bellProgress)
  );
  image(bell, b.x, b.y);
}


function mousePressed() {
  if (!gameStarted) {
    gameStarted = true;
    cooldownActive = true;
    startCoolDown();
    return;
  }
  if (gameWin == false && gameOver == false) {
    if (activeBell === -1) return;

    let b = bells[activeBell];
    let d = dist(mouseX, mouseY, b.x, b.y);


    if (d < 25) {
      console.log("CLIC");

      silkActive = false;
      timerActive = false;

      activeBell = -1;

      win++;

      bindPlaying = true;
      bindIndex = 0;

      if (win >= 5) {
        console.log("Gagné");
        gameWin = true;
        noLoop();
        return;
      }

      cooldownActive = true;
      startCoolDown();
    }

  }
  else {
    restartGame();
  }

}
