/* 
   SPRITE LOADER — Préchargement d'images pour canvas
   Générique : utilisable pour n'importe quel jeu canvas
   
   Exemple minimal :

   /*Charger un seul sprite */
   const spriteJoueur = new Image();
   spriteJoueur.src = 'joueur.png';

   /* Charger plusieurs sprites dans un objet*/
   const sprites = {};
   ['joueur', 'ennemi', 'bonus'].forEach(name => {
     const img = new Image();
     img.src = name + '.png';
     sprites[name] = img;
   });

   /*Dessiner avec vérification de chargement */
   function drawSprite(img, x, y, w, h, fallbackColor) {
     if (img && img.complete && img.naturalWidth > 0) {
       ctx.drawImage(img, x, y, w, h);
     } else {
       ctx.fillStyle = fallbackColor || '#cccccc';
       ctx.fillRect(x, y, w, h);
     }
   }

   /*Précharger des fonds par niveau dans un objet*/
   const bgFiles = { 1: 'fond1.jpg', 2: 'fond2.jpg' };
   const backgrounds = {};
   Object.entries(bgFiles).forEach(([lvl, src]) => {
     const img = new Image();
     img.src = src;
     backgrounds[lvl] = img;
   });



/* Dessiner un sprite avec fallback couleur si image non chargé */
function drawSprite(ctx, img, x, y, w, h, fallbackColor) {
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, x, y, w, h);
  } else {
    ctx.fillStyle = fallbackColor || '#cccccc';
    ctx.fillRect(x, y, w, h);
  }
}
