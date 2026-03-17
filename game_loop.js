/* 
   GAME LOOP — Boucle principale Easter Invaders
   Spécifique au jeu — à adapter selon ton projet
   

    DÉPENDANCES (charger dans cet ordre) :
   1. canvas_fenetrejeu.js
   2. collision.js
   3. sprite_loader.js
   4. float_texte.js
   5. texte_wrap.js
   6. localStorage_scores.js
   7. mobile_desktop_controls.js
   8. levels_config.js
   9. player.js
   10. enemies.js
   11. projectiles.js
   12. objetbonus.js
   13. gestion.js
   14. story.js
   15. game_loop.js
   16. boutonnav.js  ← ce fichier en dernier

*/

let state = 'idle';
let score = 0, lives = 3, level = 1;
let animId, frameCount = 0;

/*  Fonds par niveau  */
const bgFiles = {
  1:'fondecraneasterinvaders.jpg',  
  2:'fondecraneasterinvaders2.jpg',
  3:'fondecraneasterinvaders3.jpg', 
  4:'fondecraneasterinvaders.jpg',
  5:'fondecraneasterinvaders5.jpg', 
  6:'fondecraneasterinvaders6.jpg',
};
const backgrounds = {};
Object.entries(bgFiles).forEach(([lvl, src]) => {
  const img = new Image(); img.src = src; backgrounds[lvl] = img;
});

const imgFin = new Image(); imgFin.src = 'lapinensemble.jpg';

function drawBackground() {
  const bg = backgrounds[level];
  if (bg && bg.complete && bg.naturalWidth > 0) {
    ctx.drawImage(bg, 0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(0, 0, W, H);
  } else {
    ctx.fillStyle = '#080818';
    ctx.fillRect(0, 0, W, H);
    drawStars();
  }
}

function drawStars() {
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 0; i < 40; i++) {
    ctx.beginPath();
    ctx.arc((i*137.5)%W, (i*97.3)%H, 0.8, 0, Math.PI*2);
    ctx.fill();
  }
}

/*  Démarrer le jeu  */
function startGame() {
  score = 0; lives = 3; level = 1;
  initPlayer();
  bullets = []; mushrooms = []; carrots = []; floats = [];
  lastMushroomTime = 0; lastCarrotTime = 0;
  spawnEnemies();
  updateGEST();
  state = 'playing';
  document.getElementById('message').textContent = '← → pour bouger  |  Espace ou ↑ pour tirer';
  gameLoop();
}

/*  Niveau suivant  */
function  startNextLevel() {
  hideAllBtns();
  document.getElementById('next-btn').textContent = '🐣 Niveau suivant';
  document.getElementById('btn-area').style.display = 'flex';
  bullets = []; mushrooms = []; carrots = [];
  lastMushroomTime = Date.now();
  lastCarrotTime = Date.now();
  state = 'playing';
  document.getElementById('message').textContent =
    '← → pour bouger  |  Espace ou ↑ pour tirer  |  Attrape les carottes !';
  gameLoop();

}



/* Boucle principale  */
function gameLoop() {
  if (state !== 'playing') return;
  frameCount++;
  const now = Date.now();

  drawBackground();
  movePlayer();

  if (keys[' '] || keys['ArrowUp']) shoot(now);
  if (mouseClick) { shoot(now); mouseClick = false; }

  updateBullets();

  const alive = enemies.filter(e => e.alive);
  if (alive.length === 0) {
    level++; updateGEST();
    if (level > 20) { drawEndGame(); return; } /* arrêt du jeu aprés niveau 20 */
    if (level === 8) { cancelAnimationFrame(animId); showMidStory(); return; }
    spawnEnemies();
    state = 'levelscreen';
    drawLevelScreen();
    showBtn('next-btn');
    return;
  }

  moveEnemies(now);
  spawnMushroom(now, getLevelConfig());
  spawnCarrot(now);
  updateMushrooms();
  updateCarrots();

  /* Collisions balles / ennemis */
  enemies.forEach(e => {
    if (!e.alive) return;
    if (e.hit > 0) e.hit--;
    drawEnemy(e);
    if (e.y + e.h > player.y) { endGame(); return; }
    bullets.forEach((b, bi) => {
      if (hit(b, e)) {
        e.alive = false;
        const pts = { egg: 100, bell: 200, chicken: 300 };
        score += pts[e.type] || 100; updateGEST();
        addFloat(e.x + e.w/2, e.y, '+' + (pts[e.type] || 100), '#ffff44');
        bullets.splice(bi, 1);
      }
    });
  });

  if (player.hit > 0) player.hit--;
  drawHitEffect();
  drawPlayer(player);
  drawFloats();
  if (mouseX >= 0) drawCrosshair(mouseX);

  animId = requestAnimationFrame(gameLoop);
}

/*  Fin de partie  */
function endGame() {
  state = 'over';
  cancelAnimationFrame(animId);
  const finalScore = score, finalLevel = level;
  showNameOverlay(isNewBest(finalScore));

  function confirmName() {
    const name = document.getElementById('name-input').value.trim() || 'Anonyme';
    hideNameOverlay();
    addScore(name, finalScore, finalLevel);
    drawPodium(finalScore, finalLevel, name);
    showBtn('replay-btn');
  }

  document.getElementById('name-confirm-btn').onclick = confirmName;
  document.getElementById('name-input').onkeydown = e => { if (e.key === 'Enter') confirmName(); };
}

/*  Victoire finale  */
function drawEndGame() {
  cancelAnimationFrame(animId);
  state = 'gameover_win';
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(imgFin, 0, 0, W, H);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffd700'; ctx.font = 'bold 48px Arial'; ctx.textAlign = 'center';
  ctx.fillText('🎉 Félicitations !!', W/2, H/2 - 80);
  ctx.fillStyle = '#ffffff'; ctx.font = '24px Arial';
  ctx.fillText('La famille Lapin est réunie !', W/2, H/2 - 30);
  ctx.fillStyle = '#ffd700'; ctx.font = '20px Arial';
  ctx.fillText('Score final : ' + score + ' pts', W/2, H/2 + 20);
  ctx.fillStyle = '#ffffff'; ctx.font = '16px Arial';
  ctx.fillText('Merci d\'avoir joué à Easter Invaders ! 🐰', W/2, H/2 + 60);
  ctx.textAlign = 'left';
  showBtn('replay-btn');
  document.getElementById('replay-btn').textContent = '🐰 Rejouer';
}

/*  boutons  */
function showBtn(id)  { document.getElementById(id).style.display = 'inline-block'; }
function hideBtn(id)  { document.getElementById(id).style.display = 'none'; }
function hideAllBtns() {
  hideBtn('next-btn'); hideBtn('replay-btn');
  document.getElementById('start-btn').style.display = 'none';
}

function drawSaveMessage() {
  ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#080818'; ctx.fillRect(0, 0, W, H);
  drawStars(); state = 'story_end';
  document.getElementById('rules-overlay').style.display = 'flex';
  showBtn('start-btn');
  document.getElementById('start-btn').textContent = '▶ Commencer !';
}

