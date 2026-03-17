/* 
   PROJECTILES — Tirs du joueur Easter Invaders
   Spécifique au jeu — à adapter selon ton projet
   

   DÉPENDANCES :
   - canvas_fenetrejeu.js → ctx
   - player.js       → player
   - Une variable level dans ton jeu

*/

var bullets  = [];
var lastShot = 0;

/*  Tirer  */
function shoot(now) {
  if (now - lastShot > 400) {
    if (level >= 8) {
      /* Niveau 8+ : double tir */
      bullets.push({ x: player.x + player.w/2 - 25, y: player.y, w: 6, h: 12, speed: 7 });
      bullets.push({ x: player.x + player.w/2 + 15, y: player.y, w: 6, h: 12, speed: 7 });
    } else {
      bullets.push({ x: player.x + player.w/2 - 3, y: player.y, w: 6, h: 12, speed: 7 });
    }
    lastShot = now;
  }
}

/*  Déplacer et dessiner les balles */
function updateBullets() {
  bullets = bullets.filter(b => b.y > -20);
  bullets.forEach(b => {
    b.y -= b.speed;
    ctx.fillStyle = '#ffff44';
    ctx.beginPath();
    ctx.ellipse(b.x+3, b.y+6, 3, 6, 0, 0, Math.PI*2);
    ctx.fill();
  });
}
