/* 
   FLOAT TEXTE — Texte flottant animé sur canvas (+100, -1 vie...)
   Générique : utilisable pour n'importe quel jeu canvas
   

   DÉPENDANCES :
   - canvas_fenetrejeu.js → ctx

   Exemple minimal :

   var floats = [];

   // Ajouter un texte flottant
   addFloat(200, 300, '+100', '#ffff44');
   addFloat(150, 250, '-1 vie', '#ff4444');
   addFloat(300, 200, '❤️ +1', '#ff88aa');

   // Dans la boucle de jeu, appeler à chaque frame :
   drawFloats();

*/

var floats = [];

function addFloat(x, y, text, color) {
  floats.push({ x, y, text, color, alpha: 1, vy: -1.2 });
}

function drawFloats() {
  floats = floats.filter(f => {
    f.y  += f.vy;
    f.alpha -= 0.025;
    if (f.alpha <= 0) return false;
    ctx.save();
    ctx.globalAlpha = f.alpha;
    ctx.fillStyle   = f.color;
    ctx.font        = 'bold 15px Arial';
    ctx.textAlign   = 'center';
    ctx.fillText(f.text, f.x, f.y);
    ctx.restore();
    return true;
  });
}
