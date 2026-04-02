let particles = [];


function drawParticles() {
  // background(20); // Supprimé pour ne pas effacer le fond du jeu

  // Ajouter une nouvelle particule seulement si l'animation bind est en cours
  if (bindPlaying) {
    particles.push(new Particle(bindX, bindY -200));
  }

  // Mettre à jour et afficher les particules
  for (let i = particles.length - 1; i >= 0; i--) {
    let p = particles[i];
    p.update();
    p.show();

    // Supprimer les particules "mortes"
    if (p.isDead()) {
      particles.splice(i, 1);
    }
  }
}

class Particle {
  constructor(x, y) {  // Fonction appelée quand une nouvelle particule est créée (avec position initiale x, y).
    this.pos = createVector(x, y);  // Position actuelle de la particule (vecteur 2D : x et y).
    
    this.vel = p5.Vector.random2D().mult(random(200, 320));

    
    this.acc = createVector(0, 0.0);  // Accélération : force appliquée à chaque frame. Ici, 0 en x (pas de poussée latérale) et 0.0 en y (pas de gravité).
                                       // Si vous mettez 0.05, les particules tombent lentement (gravité). Contrôle l'**accélération** (changement de vitesse).
    
    this.lifespan = 255;  // Opacité de 100% au départ (255)
    this.lastUpdate = millis();  // Pour deltaTime
  }

  update() {  // Appelée à chaque frame pour mettre à jour la particule.
    let currentTime = millis();
    let dt = (currentTime - this.lastUpdate) / 1000;  // Delta time en secondes
    this.lastUpdate = currentTime;

    this.vel.add(p5.Vector.mult(this.acc, dt));     // Appliquer accélération avec deltaTime
    this.pos.add(p5.Vector.mult(this.vel, dt));     // Appliquer vitesse avec deltaTime
    this.lifespan -= 3 * (dt * 60);         // Ajuster la diminution de lifespan
  }

  show() {  // Appelée à chaque frame pour dessiner la particule.
    noStroke();                 // Pas de bordure autour de la particule.
    fill(255, this.lifespan);   // Couleur : blanc (255) avec opacité égale à lifespan. Contrôle l'**opacité** (transparence).
                                // Quand lifespan diminue, la particule devient plus transparente (fade out).
    ellipse(this.pos.x, this.pos.y, 10);  // Dessine un cercle à la position actuelle, de taille 10 pixels.
                                          // Le 10 contrôle la **taille** de la particule. Changez pour la rendre plus grande/petite.
  }

  isDead() {  // Vérifie si la particule doit être supprimée.
    return this.lifespan < 0;  // Si lifespan est négatif, la particule est "morte".
  }
}
