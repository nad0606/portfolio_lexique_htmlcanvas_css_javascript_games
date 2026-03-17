/* 
   BOUTONS NAVIGATION — Gestion des boutons start, story, replay, next
   Spécifique au jeu Easter Invaders — à adapter selon ton projet
   
 
   DÉPENDANCES :
   - story.js     → showStory(), nextStoryScene(), nextMidStoryScene(), endMidStory(), drawSaveMessage()
   - game_loop.js → startGame(), startNextLevel(), state
   - Une variable state dans ton jeu
 
   HTML ecriture :
 
   <div id="btn-area">
     <button id="start-btn">▶ Jouer</button>
     <button id="next-btn"   style="display:none">🐣 Niveau suivant</button>
     <button id="replay-btn" style="display:none">🔄 Rejouer</button>
   </div>
 
   <div id="story-controls" style="display:none">
     <button id="story-next-btn">▶ Suivant</button>
     <button id="story-skip-btn">⏭ Passer</button>
   </div>
 
   CSS ecriture :
 
   #btn-area {
     display: flex;
     justify-content: center;
     gap: 16px;
     margin-top: 10px;
     flex-wrap: wrap;
   }
   #btn-area button, #story-controls button {
     padding: 12px 28px;
     border-radius: 25px;
     border: none;
     background: linear-gradient(135deg, #f5c842, #e8833a);
     color: #fff;
     font-size: 1rem;
     font-weight: bold;
     cursor: pointer;
     box-shadow: 0 4px 16px rgba(0,0,0,0.3);
     transition: transform 0.2s, box-shadow 0.2s;
   }
   #btn-area button:hover, #story-controls button:hover {
     transform: translateY(-2px);
     box-shadow: 0 8px 24px rgba(0,0,0,0.4);
   }
   #story-controls {
     display: none;
     justify-content: center;
     gap: 16px;
     margin-top: 10px;
   }
 
*/
 
/* ── Bouton Start / Commencer ── */
document.getElementById('start-btn').addEventListener('click', e => {
  e.target.style.display = 'none';
  if (state === 'story_end') {
    /* Après la story intro → lancer le jeu */
    document.getElementById('rules-overlay').style.display = 'none';
    document.getElementById('btn-area').style.display = 'none';
    startGame();
  } else {
    /* Premier clic → lancer la story intro */
    showStory();
  }
});
 
/* ── Boutons Story : Suivant / Passer ── */
document.getElementById('story-next-btn').addEventListener('click', () => {
  if (state === 'midstory') {
    nextMidStoryScene(); /* scénario mi-parcours niveau 8 */
  } else {
    nextStoryScene();    /* scénario intro */
  }
});
 
document.getElementById('story-skip-btn').addEventListener('click', () => {
  document.getElementById('story-controls').style.display = 'none';
  if (state === 'midstory') {
    endMidStory(); /* passer le scénario mi-parcours → aller au niveau 8 */
  } else {
    document.getElementById('btn-area').style.display = 'flex';
    drawSaveMessage(); /* passer l'intro → afficher l'écran de règles */
  }
});
 
/* ── Bouton Niveau suivant ── */
document.getElementById('next-btn').addEventListener('click', () => {
  startNextLevel();
});
 
/* ── Bouton Rejouer ── */
document.getElementById('replay-btn').addEventListener('click', () => {
  hideAllBtns();
  startGame();
});