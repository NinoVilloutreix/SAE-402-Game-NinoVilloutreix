let heart;
function preloadHearts(){
    heart = loadImage("./sprites/HUD/heart.png")
    heartEmpty = loadImage("./sprites/HUD/heart_empty.png")
}

function drawHeartsEmpty() {
  let scale = 0.4;
  let w = heartEmpty.width * scale;
  let h = heartEmpty.height * scale;

  let positions = [
    { x: screenX / 1.8, y: screenY / 2.5 },
    { x: screenX / 2,    y: screenY / 2.5 },
    { x: screenX / 2.25, y: screenY / 2.5 }
  ];
  for (let i = 0; i < positions.length; i++) {
    let p = positions[i];
    image(heartEmpty, p.x, p.y, w, h);
  }
}




function drawHearts() {
  let scale = 0.4;
  let w = heart.width * scale;
  let h = heart.height * scale;

  let positions = [
    { x: screenX / 1.8, y: screenY / 2.5 },
    { x: screenX / 2,    y: screenY / 2.5 },
    { x: screenX / 2.25, y: screenY / 2.5 }
  ];

  for (let i = 0; i < lives; i++) {
    let p = positions[i];
    image(heart, p.x, p.y, w, h);
  }
}
