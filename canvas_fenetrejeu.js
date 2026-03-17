/*
   CANVAS SETUP — Initialisation du canvas de jeu
   Générique : utilisable pour n'importe quel jeu canvas

   Exemple minimal :
   const canvas = document.getElementById('gameCanvas');
   const ctx = canvas.getContext('2d');
   const W = canvas.width;
   const H = canvas.height;

   HTML ecriture :

   <canvas id="gameCanvas" width="800" height="600"></canvas>

   CSS ecriture :

   canvas {
     display: block;
     margin: 0 auto;
     background: #000;
     border-radius: 12px;
     box-shadow: 0 8px 32px rgba(0,0,0,0.5);
     max-width: 100%;
   }

*/

const canvas = document.getElementById('gameCanvas');
const ctx    = canvas.getContext('2d');
const W      = canvas.width;
const H      = canvas.height;
