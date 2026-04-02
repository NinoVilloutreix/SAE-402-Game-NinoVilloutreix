let gameOver = false;
let lives = 3;
let hitSound;
let invincible = false;
let invincibleStart = 0;
let invincibleDuration = 1500;

function preloadHitSound(){
hitSound = loadSound('sounds/hit.mp3');
}

function decreaseLife() {
    lives = lives - 1;
    hitSound.play();
    console.log("Nombre de vies :", lives);

    // ⭐ Hornet devient invincible et clignote
    invincible = true;
    invincibleStart = millis();

    if (lives <= 0) {
        console.log("TU AS PERDU !");
        gameOver = true;
        noLoop();
    }
}

