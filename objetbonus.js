/* 
   Objet bonus — Champignons (danger) et carottes (bonus)
   Spécifique au jeu Easter Invaders
  

   DÉPENDANCES :
   - canvas_fenetrejeu.js → ctx, W, H
   - collision.js    → hit()
   - player.js       → player
   - float_texte.js  → addFloat()
   - gestion.js          → updateGEST()
   - Une variable lives dans ton jeu
   - Une fonction endGame() dans ton jeu

*/

const CARROT_INTERVAL = 12000; /* à changer selon le temps que tu veux d'apparition de la carotte, 12000 = 12 sec */

var mushrooms = [], carrots = [];
var lastMushroomTime = 0, lastCarrotTime = 0;

/*  Sprites  */
const spriteCarotte    = new Image(); spriteCarotte.src    = 'carotte.png';
const spriteChampignon = new Image(); spriteChampignon.src = 'champignon.png';

function drawMushroom(m) {
  if (spriteChampignon.complete && spriteChampignon.naturalWidth > 0) {
    ctx.drawImage(spriteChampignon, m.x, m.y, m.w, m.h);
  } else {
    ctx.fillStyle = '#cc2200';
    ctx.fillRect(m.x, m.y, m.w, m.h);
  }
}

function drawCarrot(c) {
  if (spriteCarotte.complete && spriteCarotte.naturalWidth > 0) {
    ctx.drawImage(spriteCarotte, c.x, c.y, c.w, c.h);
  } else {
    ctx.fillStyle = '#ff8800';
    ctx.fillRect(c.x, c.y, c.w, c.h);
  }
}

/*  Faire tomber un champignon depuis un ennemi  */
function spawnMushroom(now, config) {
  const alive = enemies.filter(e => e.alive);
  if (alive.length === 0) return;
  if (now - lastMushroomTime > config.mushroomInterval) {
    const s = alive[Math.floor(Math.random() * alive.length)];
    mushrooms.push({ x: s.x + s.w/2 - 30, y: s.y + s.h, w: 60, h: 60, speed: config.mushroomSpeed });
    lastMushroomTime = now;
  }
}

/*  Faire tomber une carotte aléatoirement */
function spawnCarrot(now) {
  if (now - lastCarrotTime > CARROT_INTERVAL) {
    carrots.push({ x: Math.random() * (W - 30) + 10, y: -30, w: 60, h: 80, speed: 0.7 });
    lastCarrotTime = now;
  }
}

/* Mettre à jour champignons  */
function updateMushrooms() {
  mushrooms = mushrooms.filter(m => {
    m.y += m.speed;
    if (m.y > H) return false;
    drawMushroom(m);
    if (hit(m, player)) {
      lives--;
      updateGEST();
      player.hit = 30;
      addFloat(player.x + player.w/2, player.y - 10, '-1 vie', '#ff4444');
      if (lives <= 0) { endGame(); return false; }
      return false;
    }
    return true;
  });
}

/*  Mettre à jour carottes  */
function updateCarrots() {
  carrots = carrots.filter(c => {
    c.y += c.speed;
    if (c.y > H) return false;
    drawCarrot(c);
    if (hit(c, player)) {
      lives++;
      updateGEST();
      addFloat(player.x + player.w/2, player.y - 10, '+1 vie ❤️', '#ff88aa');
      return false;
    }
    return true;
  });
}
