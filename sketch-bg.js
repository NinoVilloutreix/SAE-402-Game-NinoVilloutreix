let bg;
let ground;
let cobweb;
let rug;

function preloadBg(){

    bg = loadImage("./bg/plan-BG.png")
    ground = loadImage("./bg/plan-ground.png")
    cobweb = loadImage("./bg/cobweb.png")
    rug = loadImage("./bg/rug.png")
}

function drawBg() { //-185
    imageMode(CENTER);
    let rugX = screenX/2;
    let rugY = screenY / 1.15;
    image(bg, screenX/2, screenY/2, screenX, screenX);
    image(ground, rugX, rugY-screenX/3.6, screenX, screenX);
    image(cobweb, screenX/2, screenY / 2);
    image(rug, rugX, rugY);
}
