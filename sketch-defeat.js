function drawGameOverScreen() {
  background(0, 0, 0, 200);
  fill(255);
  textSize(32);
  textAlign(CENTER, CENTER);
  text("Defeat...", width/2, height/2 - 20);
  textSize(16);
  text("Click to restart", width/2, height/2 + 20);
}