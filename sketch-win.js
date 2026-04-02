function drawGameWinScreen() {
  background(0, 0, 0, 200);
  fill(255);
  textSize(32);
  textAlign(CENTER, CENTER);
  text("Victory !", width/2, height/2 - 40);
  text("Coupon: WeaverNest", width/2, height/2);
  textSize(16);
  text("Click to restart", width/2, height/2 + 40);
}

function restartGame() {
  win = 0;
  lives = 3;
  activeBell = -1;
  bindPlaying = false;
  cooldownActive = true;
  timerActive = false;
  gameOver = false;
  gameWin = false;
  startCoolDown();
  loop();
}