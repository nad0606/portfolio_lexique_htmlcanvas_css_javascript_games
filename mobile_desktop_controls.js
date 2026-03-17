/* 
   MOBILE DESKTOP CONTROLS — 
   
   Contrôles tactiles et clavier pour jeu canvas
   - Smartphone : Générique : boutons gauche/droite ou scroll doigt + tir auto en restant appuyé
   - Ordinateur : flèches gauche / droite ou souris + tir flèche haut, click gauche ou barre espace
  

   DÉPENDANCES :
   - canvas_fenetrejeu.js → canvas, W
   - un objet player avec { x, w } dans ton jeu
   - une fonction shoot() dans ton jeu
   - une variable state === 'playing' dans ton jeu

   Exemple minimal :

   var player = { x: 100, w: 60 };
   var state  = 'playing';
   function shoot() { console.log('tir !'); }

   HTML ecriture :

   <div id="btn-area">
     <button id="btn-left">◀</button>
     <button id="btn-right">▶</button>
   </div>

   CSS ecriture :

   #btn-area {
     display: flex;
     justify-content: center;
     gap: 40px;
     margin-top: 12px;
   }
   #btn-left, #btn-right {
     width: 70px; height: 70px;
     border-radius: 50%;
     background: rgba(255,255,255,0.15);
     border: 2px solid rgba(255,255,255,0.3);
     color: #fff; font-size: 1.6rem;
     cursor: pointer; user-select: none;
     touch-action: none;
   }

*/

let autoFireInterval = null;
let keys = {};
let mouseX = -1;
let mouseClick = false;

/*  Tir automatique (mobile)  */
function startAutoFire() {
  if (autoFireInterval) return;
  autoFireInterval = setInterval(() => {
    if (state === 'playing') shoot(Date.now());
  }, 400);
}

function stopAutoFire() {
  clearInterval(autoFireInterval);
  autoFireInterval = null;
}

/*  Souris */
canvas.addEventListener('mousemove', e => {
  const r = canvas.getBoundingClientRect();
  mouseX = e.clientX - r.left;
});
canvas.addEventListener('mouseleave', () => { mouseX = -1; });
canvas.addEventListener('mousedown', e => { if (e.button === 0) mouseClick = true; });
canvas.addEventListener('contextmenu', e => e.preventDefault());

/*  scroll direct sur le canvas  */
canvas.addEventListener('touchmove', e => {
  e.preventDefault();
  const r = canvas.getBoundingClientRect();
  const touch = e.touches[0];
  const x = (touch.clientX - r.left) * (canvas.width / r.width);
  player.x = Math.max(0, Math.min(W - player.w, x - player.w / 2));
}, { passive: false });

canvas.addEventListener('touchstart', e => {
  e.preventDefault();
  startAutoFire();
  const r = canvas.getBoundingClientRect();
  const touch = e.touches[0];
  const x = (touch.clientX - r.left) * (canvas.width / r.width);
  player.x = Math.max(0, Math.min(W - player.w, x - player.w / 2));
}, { passive: false });

canvas.addEventListener('touchend', () => { stopAutoFire(); });

/*  Boutons gauche / droite  */
const btnLeft  = document.getElementById('btn-left');
const btnRight = document.getElementById('btn-right');

btnLeft.addEventListener('touchstart',  e => { e.preventDefault(); keys['ArrowLeft']  = true;  startAutoFire(); }, { passive: false });
btnLeft.addEventListener('touchend',    e => { e.preventDefault(); keys['ArrowLeft']  = false; stopAutoFire();  }, { passive: false });
btnRight.addEventListener('touchstart', e => { e.preventDefault(); keys['ArrowRight'] = true;  startAutoFire(); }, { passive: false });
btnRight.addEventListener('touchend',   e => { e.preventDefault(); keys['ArrowRight'] = false; stopAutoFire();  }, { passive: false });

/*  Clavier  */
document.addEventListener('keydown', e => {
  if (state === 'over') return;
  keys[e.key] = true;
  if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key))
    e.preventDefault();
});
document.addEventListener('keyup', e => { keys[e.key] = false; });
