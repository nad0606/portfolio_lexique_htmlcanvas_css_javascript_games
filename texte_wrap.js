/*
   TEXTE WRAP — Retour à la ligne automatique sur canvas
   Générique : utilisable pour n'importe quel jeu canvas
   

   DÉPENDANCES :
   - canvas_fenetrejeu.js → ctx

   Exemple minimal :

   ctx.font = '16px Arial';
   ctx.fillStyle = '#ffffff';
   ctx.textAlign = 'left';
   wrapText(ctx, "Un long texte qui dépasse la largeur du canvas et doit revenir à la ligne automatiquement.", 50, 100, 400, 24);
   //             contexte, texte,   x,  y,  largeur max, hauteur ligne

*/

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line, x, y);
      line = words[i] + ' ';
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y);
}
