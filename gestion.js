/* ══════════════════════════════════════════════════════
   Gestion score vie level — Affichage score / vies / niveau Easter Invaders
   Spécifique au jeu — à adapter selon ton projet
   ══════════════════════════════════════════════════════

   DÉPENDANCES :
   - canvas_fenetrejeu.js → ctx, W, H
   - sprite_loader.js → drawSprite()
   - texte_wrap.js   → wrapText()
   - localStorage_scores.js → scores, isNewBest()
   - Une variable score, lives, level dans ton jeu

   HTML ecriture :

   <div id="GEST">
     <span>Score : <strong id="score">0</strong></span>
     <span id="lives">❤️❤️❤️</span>
     <span>Niveau : <strong id="level">1</strong></span>
   </div>
   <div id="message"></div>

   CSS ecriture :

   #gest {
     display: flex; justify-content: space-between;
     padding: 8px 16px; background: rgba(0,0,0,0.6);
     color: #fff; font-family: Arial, sans-serif;
     font-size: 1rem; border-radius: 8px;
     margin-bottom: 8px;
   }
   #message {
     text-align: center; color: rgba(255,255,255,0.6);
     font-size: 0.8rem; margin-top: 6px;
     font-family: Arial, sans-serif;
   }

*/

function updateGEST() {
  document.getElementById('score').textContent  = score;
  document.getElementById('lives').textContent  = '❤️'.repeat(Math.max(0, lives));
  document.getElementById('level').textContent  = level;
}

/* Écran de passage de niveau */
function drawLevelScreen() {
  const bg = backgrounds[level];
  if (bg && bg.complete) ctx.drawImage(bg, 0, 0, W, H);
  else drawBackground();

  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.beginPath(); ctx.roundRect(W/2-200, H/2-100, 400, 170, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(180,120,255,0.5)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(W/2-200, H/2-100, 400, 170, 16); ctx.stroke();
  ctx.fillStyle = '#ffd700'; ctx.font = 'bold 26px Arial'; ctx.textAlign = 'center';
  ctx.fillText('🎉 Félicitations !', W/2, H/2 - 50);
  ctx.fillStyle = '#ffffff'; ctx.font = '20px Arial';
  ctx.fillText('Tu passes au niveau ' + level, W/2, H/2 - 10);
  ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.font = '15px Arial';
  ctx.fillText('Prêt(e) ? Clique sur le bouton pour continuer !', W/2, H/2 + 30);
  ctx.restore();
}

/* Podium fin de partie  */
function drawPodium(finalScore, finalLevel, playerName) {
  const best = isNewBest(finalScore);
  drawBackground();
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.beginPath(); ctx.roundRect(W/2-220, 20, 440, H-40, 18); ctx.fill();
  ctx.strokeStyle = 'rgba(220,60,60,0.5)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(W/2-220, 20, 440, H-40, 18); ctx.stroke();

  ctx.fillStyle = '#ff4444'; ctx.font = 'bold 28px Arial'; ctx.textAlign = 'center';
  ctx.fillText('😵 Perdu !', W/2, 68);
  ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = '14px Arial';
  ctx.fillText('Les ennemis ont été plus forts cette fois !', W/2, 96);

  if (best) {
    ctx.fillStyle = '#ffd700'; ctx.font = 'bold 14px Arial';
    ctx.fillText('🏆 Félicitations ' + playerName + ', nouveau meilleur score !', W/2, 122);
  }

  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.font = '12px Arial';
  ctx.fillText('Ton score', W/2, 150);
  ctx.fillStyle = '#ffd700'; ctx.font = 'bold 42px Arial';
  ctx.fillText(finalScore, W/2, 198);
  ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.font = '12px Arial';
  ctx.fillText('niveau ' + finalLevel, W/2, 218);

  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 15px Arial';
  ctx.fillText('— Classement —', W/2, 252);

  const medals = ['🥇','🥈','🥉'];
  const podiumColors = ['#ffd700','#c0c0c0','#cd7f32'];

  scores.forEach((s, i) => {
    const y = 284 + i * 62;
    const isCurrent = (s.name === playerName && s.score === finalScore && s.level === finalLevel);
    const bx = W/2-175, bw = 350, bh = 50;
    ctx.fillStyle = isCurrent ? 'rgba(255,215,0,0.12)' : 'rgba(255,255,255,0.05)';
    ctx.beginPath(); ctx.roundRect(bx, y-30, bw, bh, 8); ctx.fill();
    if (isCurrent) {
      ctx.strokeStyle = 'rgba(255,215,0,0.45)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(bx, y-30, bw, bh, 8); ctx.stroke();
    }
    ctx.font = '20px Arial'; ctx.textAlign = 'left';
    ctx.fillText(medals[i] || '', bx+8, y-2);
    ctx.fillStyle = podiumColors[i] || '#fff'; ctx.font = 'bold 14px Arial';
    ctx.fillText('#'+(i+1), bx+38, y-2);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 15px Arial';
    ctx.fillText(s.name || '???', bx+65, y-2);
    ctx.fillStyle = '#ffd700'; ctx.font = 'bold 17px Arial'; ctx.textAlign = 'right';
    ctx.fillText(s.score+' pts', bx+bw-10, y-2);
    ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.font = '12px Arial';
    ctx.fillText('niv. '+s.level, bx+bw-10, y+16);
  });
  ctx.restore();
}
