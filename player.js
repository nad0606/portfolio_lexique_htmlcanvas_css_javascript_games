/* 
   PLAYER — Joueur Easter Invaders (Lapin)
   Spécifique au jeu — à adapter selon ton projet
  

   DÉPENDANCES :
   - canvas_fenetrejeu.js  → ctx, W, H
   - sprite_loader.js → drawSprite()
   - mobile_desktop_controls.js → keys, mouseX

   Exemple d'initialisation :
   player = { x: W/2 - 60, y: H - 120, w: 120, h: 120, speed: 4, hit: 0 };

*/

/*  Sprites du joueur  */
const spriteLabin  = new Image(); spriteLabin.src  = 'lapinface.png'; /* j'ai changé l'image du joueur principal au milieu du jeu donc j'ai 2 sprites */
const spriteLabin2 = new Image(); spriteLabin2.src = 'lapin2fusils.png';

var player;

function initPlayer() {
  player = { x: W/2 - 60, y: H - 120, w: 120, h: 120, speed: 4, hit: 0 };
}

/*  Déplacer le joueur  */
function movePlayer() {
  if (mouseX >= 0) {
    player.x = Math.max(0, Math.min(W - player.w, mouseX - player.w / 2));
  } else {
    if (keys['ArrowLeft']  || keys['a']) player.x = Math.max(0, player.x - player.speed);
    if (keys['ArrowRight'] || keys['d']) player.x = Math.min(W - player.w, player.x + player.speed);
  }
}

/*  Dessiner le joueur  */
function drawPlayer(p) {
  /* Niveau 8+ : lapin avec 2 fusils */
  const sprite = level >= 8 ? spriteLabin2 : spriteLabin;
   if (sprite.complete && sprite.naturalWidth > 0) {
    ctx.drawImage(sprite, p.x, p.y, p.w, p.h);
  } else {
    ctx.fillStyle = '#e8e8e8';
    ctx.fillRect(p.x, p.y, p.w, p.h);
  }
  if (p.hit > 0) {
    ctx.strokeStyle = 'rgba(255,100,100,0.6)';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x, p.y, p.w, p.h);
  }
}


/*  Effet flash rouge quand touché par ennemis */
function drawHitEffect() {
  if (player.hit <= 0) return;
  const alpha = player.hit / 30;
  const gradient = ctx.createRadialGradient(W/4, H/4, H*0.4, W/4, H/4, H);
  gradient.addColorStop(0, 'rgba(255,0,0,0)');
  gradient.addColorStop(1, `rgba(255,0,0,${alpha * 0.7})`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);
}

/*  Viseur souris  */
function drawCrosshair(x) {
  const cy = player.y + player.h / 2;
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x-8, cy); ctx.lineTo(x+8, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, cy-8); ctx.lineTo(x, cy+8); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, cy, 5, 0, Math.PI*2); ctx.stroke();
}
