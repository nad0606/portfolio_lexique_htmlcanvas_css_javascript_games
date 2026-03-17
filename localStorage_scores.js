/* 
   LOCALSTORAGE SCORES — Sauvegarde du classement en local
   Générique : utilisable pour n'importe quel jeu avec scores
   

   Exemple minimal :
   loadScores();
   addScore('Emma', 1500, 3);   // nom, score, niveau
   isNewBest(2000);             // → true si meilleur score
   saveScores();

   HTML ecriture :

   <!-- Overlay saisie du pseudo -->
   <div id="name-overlay" style="display:none">
     <p id="overlay-msg"></p>
     <input type="text" id="name-input" placeholder="Ton pseudo...">
     <button id="name-confirm-btn">✅ Valider</button>
   </div>

   CSS ecriture :

   #name-overlay {
     position: fixed; top: 0; left: 0;
     width: 100%; height: 100%;
     background: rgba(0,0,0,0.8);
     display: flex; flex-direction: column;
     align-items: center; justify-content: center;
     gap: 16px; z-index: 9999;
   }
   #name-input {
     padding: 10px 20px; border-radius: 20px;
     border: 2px solid #ffd700; font-size: 1rem;
     text-align: center;
   }
   #name-confirm-btn {
     padding: 10px 28px; border-radius: 20px;
     background: #ffd700; border: none;
     font-size: 1rem; cursor: pointer; font-weight: bold;
   }

*/

const STORAGE_KEY = 'monJeuScores'; /* ← changer selon ton jeu */
const MAX_SCORES  = 3;
let scores = [];

function loadScores() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s) scores = JSON.parse(s);
  } catch(e) {}
}

function saveScores() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(scores)); }
  catch(e) {}
}

function addScore(name, newScore, lvl) {
  scores.push({ name, score: newScore, level: lvl });
  scores.sort((a, b) => b.score - a.score);
  if (scores.length > MAX_SCORES) scores = scores.slice(0, MAX_SCORES);
  saveScores();
}

function isNewBest(newScore) {
  return scores.length === 0 || newScore >= scores[0].score;
}

function showNameOverlay(isBest) {
  const overlay = document.getElementById('name-overlay');
  document.getElementById('overlay-msg').textContent = isBest
    ? '🌟 Nouveau meilleur score ! Entre ton pseudo !'
    : 'Entre ton pseudo pour le classement';
  document.getElementById('name-input').value = '';
  overlay.style.display = 'flex';
  setTimeout(() => document.getElementById('name-input').focus(), 50);
}

function hideNameOverlay() {
  document.getElementById('name-overlay').style.display = 'none';
}

loadScores();
