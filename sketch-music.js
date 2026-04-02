// Variables pour la musique et l'ambiance
let music;
let ambiance;


function preloadMusic() {
  music = loadSound('sounds/red_memory.wav');
  ambiance = loadSound('sounds/scritch.mp3');
}

function playMusic() {
  if (music && !music.isPlaying()) {
    music.loop();  // Joue la musique en boucle
  }
}

function playAmbiance() {
  if (ambiance && !ambiance.isPlaying()) {
    ambiance.loop();  // Joue l'ambiance en boucle
  }
}

function stopMusic() {
  if (music) {
    music.stop();
  }
}

function stopAmbiance() {
  if (ambiance) {
    ambiance.stop();
  }
}