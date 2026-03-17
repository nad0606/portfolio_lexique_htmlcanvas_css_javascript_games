/* 
   LEVELS CONFIG — Configuration des niveaux Easter Invaders
   Spécifique au jeu — à adapter selon ton projet
   

   DÉPENDANCES :
   - canvas_fenetrejeu.js → W

   Formations disponibles : 'lines', 'v', 'circle', 'zigzag', 'random'

*/

const levelConfigs = [

  /* modifie le nombre de niveau, la formation, le nombre d'ennemi, leur vitesse, le nombre de champignon qu'ils lancent et la vitesse des champignons */

  /* Niveau 1  */ { formation:'lines',   enemyCount:8,  speed:0.4, mushroomInterval:5000, mushroomSpeed:1.8 }, 
  /* Niveau 2  */ { formation:'lines',   enemyCount:10, speed:0.5, mushroomInterval:4500, mushroomSpeed:2.0 },
  /* Niveau 3  */ { formation:'v',       enemyCount:8,  speed:0.6, mushroomInterval:4000, mushroomSpeed:2.2 },
  /* Niveau 4  */ { formation:'v',       enemyCount:10, speed:0.5, mushroomInterval:3800, mushroomSpeed:2.4 },
  /* Niveau 5  */ { formation:'circle',  enemyCount:9,  speed:0.6, mushroomInterval:3500, mushroomSpeed:2.6 },
  /* Niveau 6  */ { formation:'circle',  enemyCount:12, speed:0.7, mushroomInterval:3200, mushroomSpeed:2.8 },
  /* Niveau 7  */ { formation:'lines',   enemyCount:12, speed:0.6, mushroomInterval:3000, mushroomSpeed:3.0 },
  /* Niveau 8  */ { formation:'lines',   enemyCount:14, speed:0.7, mushroomInterval:2800, mushroomSpeed:3.2 },
  /* Niveau 9  */ { formation:'zigzag',  enemyCount:10, speed:0.8, mushroomInterval:2600, mushroomSpeed:3.4 },
  /* Niveau 10 */ { formation:'zigzag',  enemyCount:14, speed:0.7, mushroomInterval:2400, mushroomSpeed:3.6 },
  /* Niveau 11 */ { formation:'random',  enemyCount:14, speed:0.8, mushroomInterval:2200, mushroomSpeed:3.8 },
  /* Niveau 12 */ { formation:'circle',  enemyCount:10, speed:1.0, mushroomInterval:2000, mushroomSpeed:4.0 },
  /* Niveau 13 */ { formation:'v',       enemyCount:12, speed:1.0, mushroomInterval:1800, mushroomSpeed:4.2 },
  /* Niveau 14 */ { formation:'v',       enemyCount:14, speed:1.0, mushroomInterval:1600, mushroomSpeed:4.4 },
  /* Niveau 15 */ { formation:'zigzag',  enemyCount:16, speed:0.9, mushroomInterval:1400, mushroomSpeed:4.6 },
  /* Niveau 16 */ { formation:'random',  enemyCount:16, speed:0.7, mushroomInterval:1200, mushroomSpeed:4.8 },
  /* Niveau 17 */ { formation:'circle',  enemyCount:12, speed:1.4, mushroomInterval:1100, mushroomSpeed:5.0 },
  /* Niveau 18 */ { formation:'v',       enemyCount:18, speed:1.2, mushroomInterval:1000, mushroomSpeed:5.2 },
  /* Niveau 19 */ { formation:'zigzag',  enemyCount:18, speed:1.0, mushroomInterval:900,  mushroomSpeed:5.4 },
  /* Niveau 20 */ { formation:'random',  enemyCount:18, speed:1.1, mushroomInterval:800,  mushroomSpeed:5.6 },
];

function getLevelConfig() {
  const idx = Math.min(level - 1, levelConfigs.length - 1);
  return levelConfigs[idx];
}

function getFormationPositions(formation, count) {
  const positions = [];
  const cx = W / 2;

  if (formation === 'lines') {
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < count; c++)
        positions.push({
          x: 80 + c * (W - 160) / (count - 1 || 1),
          y: 60 + r * 60
        });

  } else if (formation === 'v') {
  const cols = count;
  const half = Math.ceil(cols / 2);
  
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < cols; i++) {
      const xOffset = i < half 
        ? cx - (half - i) * 70 
        : cx + (i - half + 1) * 70;
      positions.push({
        x: Math.max(50, Math.min(W - 50, xOffset)),
        y: 30 + row * 70 + (Math.abs(i - half + 0.5)) * 15
      });
    }
  }

  for (let i = 0; i < cols; i++) {
    const xOffset = i < half 
      ? cx - (half - i) * 70 
      : cx + (i - half + 1) * 70;
    positions.push({
      x: Math.max(50, Math.min(W - 50, xOffset)),
      y: 30 + 2 * 70 + (Math.abs(i - half + 0.5)) * 15
    });
  }


  } else if (formation === 'circle') {
    const total = count * 3;
    const radius = 180;
    for (let i = 0; i < total; i++) {
      const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
      positions.push({
        x: cx + Math.cos(angle) * radius,
        y: 180 + Math.sin(angle) * 80
      });
    }

  } else if (formation === 'zigzag') {
    const total = count * 3;
    const cols  = Math.ceil(total / 3);
    for (let i = 0; i < total; i++) {
      positions.push({
        x: 80 + (i % cols) * ((W - 160) / (cols - 1 || 1)),
        y: 40 + Math.floor(i / cols) * 70 + (i % 2) * 30
      });
    }

  } else if (formation === 'random') {
    const total = count * 3;
    for (let i = 0; i < total; i++) {
      positions.push({
        x: 80 + Math.random() * (W - 160),
        y: 40 + Math.random() * 150
      });
    }
  }

  return positions;
}
