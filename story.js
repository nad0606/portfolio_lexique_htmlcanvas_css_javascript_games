/* 
   STORY — Scènes cinématiques Easter Invaders
   Spécifique au jeu — à adapter selon ton projet
   

   DÉPENDANCES :
   - canvas_fenetrejeu.js → ctx, W, H
   - texte_wrap.js   → wrapText()
   - Une variable state dans ton jeu

   HTML ecriture :

   <div id="story-controls" style="display:none">
     <button id="story-next-btn">▶ Suivant</button>
     <button id="story-skip-btn">⏭ Passer</button>
   </div>

*/

/*  Images story  */
const storyImages = {};
['lapinfamille','lapinkidnapping','lapinlapinedebutjeu', /* met toutes les images que tu va utiliser içi */
 'lapinapinecalin2','lapinlapinepeur2','3lapinspeur','lapinensemble'].forEach(name => {
  const img = new Image();
  img.src = name + '.jpg';
  storyImages[name] = img;
});

/* Scènes intro  image : nom image de fond fixe pour moi, speaker : qui parle ?, text : texte que tu souhaites afficher */
const storyScenes = [
  { image:'lapinfamille',       speaker:'Narration',        text:"Il était une fois, dans une clairière enchantée, une famille de lapins qui coulait des jours heureux." },
  { image:'lapinfamille',       speaker:'Papa Lapin',        text:"Regardez notre belle clairière, mes enfants ! N'est-ce pas le plus beau endroit du monde ?" },
  { image:'lapinfamille',       speaker:'Petit Lapereau',    text:"Oui, Papa Lapin ! C'est le paradis !" },
  { image:'lapinkidnapping',    speaker:'Monsieur Poulet',   text:"Eh bien, eh bien ! Une famille de lapins heureuse dans leur belle clairière !" },
  { image:'lapinkidnapping',    speaker:'Maman Lapine',      text:"Papa Lapin, aide-moi !" },
  { image:'lapinkidnapping',    speaker:'Papa Lapin',        text:"Laissez Maman Lapine tranquille !" },
  { image:'lapinkidnapping',    speaker:'Monsieur Poulet',   text:"Oh, vous pensez que vous pouvez m'arrêter ?" },
  { image:'lapinkidnapping',    speaker:'Papa Lapin',        text:"Je vais vous retrouver ! Et je vais sauver Maman Lapine !" },
  { image:'lapinlapinedebutjeu',speaker:'Papa Lapin',        text:"Maman Lapine ! Je ne peux pas te laisser seule !" },
  { image:'lapinlapinedebutjeu',speaker:'Maman Lapine',      text:"Tu le dois. Pour nos petits. Promets-moi de rester fort !" },
];

/*  Scènes mi-parcours (niveau 8), j'ai un 2ème scénario aprés le niveau 7 qui s'active automatiquement */
const midStoryScenes = [
  { image:'lapinapinecalin2',  speaker:'Papa Lapin',      text:"Maman Lapine ! Je t'ai trouvée !" },
  { image:'lapinapinecalin2',  speaker:'Maman Lapine',    text:"Papa Lapin... C'est vraiment toi ? Tu es venu après tout ce chemin ?" },
  { image:'lapinapinecalin2',  speaker:'Papa Lapin',      text:"Je ne t'aurais jamais laissée ici." },
  { image:'lapinlapinepeur2',  speaker:'Maman Lapine',    text:"Nos bébés... Il est revenu chercher nos bébés ! Oh non !" },
  { image:'lapinlapinepeur2',  speaker:'Papa Lapin',      text:"Il ne veut pas juste nous faire du mal, IL VEUT NOUS DETRUIRE !" },
  { image:'3lapinspeur',       speaker:'Monsieur Poulet', text:"Alors, mes petits lapereaux... Papa et maman sont partis vous chercher ?" },
  { image:'3lapinspeur',       speaker:'Lapereau 1',      text:"Laissez-nous tranquilles ! Papa va venir et il sera très en colère !" },
  { image:'3lapinspeur',       speaker:'Lapereau 2',      text:"J'ai froid... Je veux retourner dans la clairière avec Maman !" },
];

let storyIndex    = 0;
let midStoryIndex = 0;

const speakerColors = { /* Couleur du texte selon qui parle */
  'Narration':       '#ffffff',
  'Papa Lapin':      '#ffd700',
  'Petit Lapereau':  '#aaffaa',
  'Maman Lapine':    '#f876aa',
  'Monsieur Poulet': '#ea0d0d',
  'Lapereau 1':      '#aaffaa',
  'Lapereau 2':      '#aaffaa',
};

/*  Dessiner une scène story générique  */
function drawScene(scene) {
  const img = storyImages[scene.image];
  ctx.clearRect(0, 0, W, H);
  if (img && img.complete && img.naturalWidth > 0) ctx.drawImage(img, 0, 0, W, H);
  else { ctx.fillStyle = '#080818'; ctx.fillRect(0, 0, W, H); }

  const isNarration = scene.speaker === 'Narration';
  if (isNarration) {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.beginPath(); ctx.roundRect(40, 30, W-80, 90, 12); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = 'italic 16px Arial'; ctx.textAlign = 'center';
    wrapText(ctx, scene.text, W/2, 62, W-120, 24);
  } else {
    const boxH = 140, boxY = H - boxH - 20;
    ctx.fillStyle = 'rgba(0,0,0,0.72)';
    ctx.beginPath(); ctx.roundRect(40, boxY, W-80, boxH, 14); ctx.fill();
    ctx.strokeStyle = speakerColors[scene.speaker] || '#fff'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(40, boxY, W-80, boxH, 14); ctx.stroke();
    ctx.fillStyle = speakerColors[scene.speaker] || '#fff';
    ctx.font = 'bold 18px Arial'; ctx.textAlign = 'left';
    ctx.fillText(scene.speaker + ' :', 65, boxY + 30);
    ctx.fillStyle = '#ffffff'; ctx.font = '16px Arial';
    wrapText(ctx, scene.text, 65, boxY + 58, W-120, 24);
  }
  ctx.textAlign = 'left';
}

function showStory()    { state = 'story';    storyIndex = 0;    drawScene(storyScenes[0]);    document.getElementById('story-controls').style.display = 'flex'; }
function showMidStory() { state = 'midstory'; midStoryIndex = 0; drawScene(midStoryScenes[0]); document.getElementById('story-controls').style.display = 'flex'; }

function nextStoryScene() { /* scénario du début du jeu */
  storyIndex++;
  if (storyIndex >= storyScenes.length) endStory();
  else drawScene(storyScenes[storyIndex]);
}
function nextMidStoryScene() { /* scénario aprés niveau 7 */
  midStoryIndex++;
  if (midStoryIndex >= midStoryScenes.length) endMidStory();
  else drawScene(midStoryScenes[midStoryIndex]);
}

function endStory() { /* scénario fin du jeu aprés niveau 20 */
  document.getElementById('story-controls').style.display = 'none';
  document.getElementById('btn-area').style.display = 'flex';
  drawSaveMessage();
}
function endMidStory() {
  document.getElementById('story-controls').style.display = 'none';
  document.getElementById('btn-area').style.display = 'flex';
  showBtn('next-btn');
  document.getElementById('next-btn').textContent = '▶ Continuer niveau 8';
}
