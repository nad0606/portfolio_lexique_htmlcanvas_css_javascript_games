/* 
   ENEMIES — Ennemis Easter Invaders (poulets, oeufs, cloches)
   Spécifique au jeu — à adapter selon ton projet
   

   DÉPENDANCES :
   - canvas_fenetrejeu.js   → ctx, W
   - sprite_loader.js  → drawSprite()
   - levels_config.js  → getLevelConfig(), getFormationPositions()

*/

/*  Sprites ennemis  */
const spritesEnemies = {
  chicken: [new Image(), new Image(), new Image()],
  egg:     [new Image(), new Image(), new Image()],
  bell:    [new Image(), new Image(), new Image()],
};
spritesEnemies.chicken[0].src = 'soldatpoulet.png';
spritesEnemies.chicken[1].src = 'soldatpoulet2.png';
spritesEnemies.chicken[2].src = 'soldatpoulet3.png';
spritesEnemies.egg[0].src     = 'soldatoeuf.png';
spritesEnemies.egg[1].src     = 'soldatoeuf2.png';
spritesEnemies.egg[2].src     = 'soldatoeuf3.png';
spritesEnemies.bell[0].src    = 'soldatcloche.png';
spritesEnemies.bell[1].src    = 'soldatcloche2.png';
spritesEnemies.bell[2].src    = 'soldatcloche3.png';

var enemies = [];
var enemyDir = 1;
var circleAngle = 0;
var circleY = 50;
var lastDropTime = 0;

/*  Créer la vague d'ennemis  */
function spawnEnemies() {
  enemies = [];
  const config = getLevelConfig();
  const types = ['egg', 'bell', 'chicken'];
  const positions = getFormationPositions(config.formation, config.enemyCount);

  let idx = 0;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < config.enemyCount; c++) {
      const pos = positions[idx] || { x: 80 + c * 80, y: 60 + r * 80 };
      enemies.push({
        x: pos.x - 40, y: pos.y,
        w: 80, h: 80,
        type: types[r],
        variant: c % 3,
        alive: true, hit: 0
      });
      idx++;
    }
  }
  enemyDir   = 1;
  circleAngle = 0;
  circleY    = 50;
  lastDropTime = 0;
}

/*  Dessiner un ennemi  */

function drawEnemy(e) {
  if (!e.alive) return;
  ctx.save();
  if (e.hit > 0) ctx.globalAlpha = 0.5;
  const img = spritesEnemies[e.type][e.variant];
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, e.x, e.y, e.w, e.h);
  } else {
    const fallbacks = { chicken: '#f5c842', egg: '#FF9AA2', bell: '#d4a0ff' }; /* vous pouvez mettre vaut image (le mieux sans fond d'image)*/  
  drawSprite(ctx, img, e.x, e.y, e.w, e.h, fallbacks[e.type]);
  }
  ctx.restore();
}

/*  Déplacer les ennemis selon la formation  */

function moveEnemies(now) {
  const config  = getLevelConfig();
  const alive   = enemies.filter(e => e.alive);

 if (config.formation === 'circle') {
  circleAngle += 0.008;
  const cx = W / 2;
  if (now - lastDropTime > 2000) {
    circleY += 20;
    lastDropTime = now;
  }
  alive.forEach((e, i) => {
    const angle = circleAngle + (i / alive.length) * Math.PI * 2;
   e.x = cx + Math.cos(angle) * 280 - e.w / 2;  
    e.y = circleY + Math.sin(angle) * 80;
  });

  } else {
   alive.forEach(e => { e.x += enemyDir * config.speed; });
    const lx = Math.min(...alive.map(e => e.x));
    const rx = Math.max(...alive.map(e => e.x + e.w));
    const border = config.formation === 'lines' ? 10 : 150;
    if (rx > W - border || lx < border) {
      enemyDir *= -1;
      if (config.formation === 'lines') {
        alive.forEach(e => { e.y += 15; });
      }
    }
    if (config.formation !== 'lines' && config.formation !== 'circle') {
  const dropInterval = config.formation === 'v' ? 3000 
    : config.formation === 'zigzag' ? 2000 
    : 2000;
  if (now - lastDropTime > dropInterval) {
    alive.forEach(e => { e.y += 20; });
    lastDropTime = now;
  }
    }}}