/* 
   COLLISION — Détection de collision entre deux rectangles (AABB)
   Générique : utilisable pour n'importe quel jeu 2D
   

   Exemple minimal :
   var joueur = { x: 100, y: 200, w: 50, h: 50 };
   var ennemi = { x: 120, y: 210, w: 40, h: 40 };

   if (hit(joueur, ennemi)) {
     console.log('Collision !');
   }

*/

/* Retourne true si les deux rectangles se chevauchent */

function hit(a, b) {
  return a.x < b.x + b.w &&
         a.x + a.w > b.x &&
         a.y < b.y + b.h &&
         a.y + a.h > b.y;
}
