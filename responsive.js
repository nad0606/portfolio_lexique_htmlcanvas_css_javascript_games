/* 
   RESPONSIVE — Adaptation du canvas pour mobile et desktop
   Générique : utilisable pour n'importe quel jeu canvas
   
 
   DÉPENDANCES :
   - canvas_fenetrejeu.js → canvas
 
   Exemple minimal :
   adaptCanvas();
   window.addEventListener('resize', adaptCanvas);
 
   HTML ecriture :
 
   <div id="game-wrapper">
     <canvas id="gameCanvas" width="800" height="600"></canvas>
     <div id="btn-area">
       <button id="btn-left">◀</button>
       <button id="btn-right">▶</button>
     </div>
   </div>
 
   CSS ecriture :
 
   #game-wrapper {
     display: flex;
     flex-direction: column;
     align-items: center;
     width: 100%;
   }
 
   canvas {
     display: block;
     max-width: 100%;
     height: auto;
   }
 
   /* Boutons visibles uniquement sur mobile 
   #btn-area {
     display: none;
   }
 
   @media (max-width: 768px) {
     #btn-area {
       display: flex;
       justify-content: center;
       gap: 40px;
       margin-top: 12px;
     }
     canvas {
       width: 100vw;
       height: auto;
     }
   }
 
*/
 
/* Détecte si l'utilisateur est sur mobile */
const isMobile = () => window.matchMedia('(max-width: 768px)').matches;
 
/* Adapte la taille du canvas à l'écran */
function adaptCanvas() {
  if (isMobile()) {
    const ratio = canvas.width / canvas.height;
    const newW  = window.innerWidth;
    canvas.style.width  = newW + 'px';
    canvas.style.height = (newW / ratio) + 'px';
    /* Afficher les boutons tactiles sur mobile */
    document.getElementById('btn-area').style.display = 'flex';
  } else {
    canvas.style.width  = '';
    canvas.style.height = '';
    /* Cacher les boutons sur desktop */
    document.getElementById('btn-area').style.display = 'none';
  }
}
 
adaptCanvas();
window.addEventListener('resize', adaptCanvas);