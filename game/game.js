'use strict';
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const panel = document.querySelector('.panel');
const heading = document.querySelector('#heading');
const instructions = document.querySelector('#instructions');
const start = document.querySelector('#start');
const thumbZone = document.querySelector('#thumb-zone');
const gamepad = document.querySelector('#gamepad');
const shootButton = document.querySelector('#shoot-control');
const joystick = document.querySelector('#joystick');
let stick = null;
const status = document.querySelector('#status');

const art = new Image();
art.src = './assets/original.png';
const routeArt = new Image();
routeArt.src = './assets/routes.png';
const newWorldArt = new Image();
newWorldArt.src = './assets/rooftop-worlds.png';
const enemyArt = new Image();
enemyArt.src = './assets/enemies.png';
const backdrop = document.createElement('canvas');
backdrop.width = 576;
backdrop.height = 892;
const ghost = document.createElement('canvas');
ghost.width = 114;
ghost.height = 103;
function prepareArt() {
  const base = backdrop.getContext('2d');
  // Keep the original title, buildings, dog, fence, and mailbox from the left screen.
  base.drawImage(art, 142, 78, 576, 527, 0, 0, 576, 527);
  // The other screen has the same underground artwork with the ghost out of the way.
  base.drawImage(art, 817, 605, 576, 365, 0, 527, 576, 365);

  const sprite = ghost.getContext('2d');
  const outline = [
    [25,37],[25,29],[34,24],[47,15],[59,10],[70,7],[84,6],[92,8],
    [96,12],[98,22],[105,28],[105,32],[101,35],[103,43],[107,51],
    [108,62],[103,75],[96,85],[87,93],[74,98],[61,100],[49,99],
    [42,101],[31,99],[16,93],[7,86],[4,78],[9,69],[16,62],[23,60],
    [20,57],[16,52],[14,45],[21,44],[31,49],[38,51],[36,44],[31,40],
  ];
  sprite.beginPath();
  for (const [x, y] of outline) sprite.lineTo(x, y);
  sprite.closePath();
  sprite.clip();
  sprite.drawImage(art, 332, 743, 114, 103, 0, 0, 114, 103);
}


function write(text, x, y, size, color = '#ffe2ab') {
  ctx.font = '700 ' + size + 'px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.shadowColor = '#251125';
  ctx.shadowBlur = 9;
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.shadowBlur = 0;
}

function drawGhost(x, y, now) {
  y += Math.sin(now / 170) * 5;
  for (let i = 1; i <= 13; i++) {
    const alpha = (14 - i) / 43;
    const drift = i * 5;
    ctx.fillStyle = 'rgba(177, 155, 255,' + alpha + ')';
    ctx.beginPath();
    ctx.arc(x - 27 - drift, y + 9 + Math.sin(now / 140 + i * .45) * (2 + i * .32), 1.2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowColor = '#c4a3ff';
  ctx.shadowBlur = 14;
  ctx.drawImage(ghost, x - 45, y - 45, 91, 83);
  ctx.shadowBlur = 0;
}


const W = 576;
const zoom = 1.10;
const viewWidth = W / zoom;
const musicButton = document.querySelector('#music');
const levels = [{"name":"Lantern Lane","orb":{"x":806,"y":450},"patrolSpeed":0.86,"pursuit":0,"end":2240,"mailbox":2130,"checkpoint":{"x":1225,"y":752},"platforms":[[0,1165,489,"street"],[552,848,296,"roof"],[1175,1500,752,"cellar"],[1490,1620,675,"cellar"],[1610,1850,590,"cellar"],[1710,2240,489,"street"]],"wall":{"x":1344,"end":1380,"top":545,"bottom":752},"mail":[[305,455],[692,259],[1430,713]],"enemies":[["bat",464,420,0],["hound",1010,462,88],["bat",1960,409,30],["wisp",795,245,26]]},{"name":"Rooftop Row","orb":{"x":1580,"y":289},"patrolSpeed":1.24,"pursuit":18,"end":2310,"mailbox":2200,"checkpoint":{"x":1220,"y":251},"platforms":[[0,470,489,"street"],[430,700,410,"roof"],[650,890,330,"roof"],[850,1140,251,"roof"],[1200,1440,251,"roof"],[1500,1720,325,"roof"],[1760,1990,405,"roof"],[1950,2310,489,"street"]],"wall":{"x":1330,"end":1363,"top":130,"bottom":251},"mail":[[245,455],[1030,219],[1620,293],[570,378]],"enemies":[["wisp",570,369,26],["bat",1300,199,33],["hound",2070,462,80]]},{"name":"Hollow Crossing","orb":{"x":1490,"y":469},"patrolSpeed":1.6,"pursuit":32,"end":2520,"mailbox":2420,"checkpoint":{"x":460,"y":752},"platforms":[[0,360,489,"street"],[365,720,752,"cellar"],[770,1020,752,"cellar"],[980,1220,670,"cellar"],[1185,1410,587,"cellar"],[1375,1620,505,"cellar"],[1580,1780,424,"roof"],[1855,2060,424,"roof"],[2020,2520,489,"street"]],"wall":{"x":630,"end":672,"top":540,"bottom":752},"mail":[[260,452],[850,718],[1930,392],[1100,638],[1710,392]],"enemies":[["bat",520,701,34],["wisp",890,710,35],["bat",1270,535,38],["hound",2190,462,100]]},{"name":"Chimney Steps","end":2600,"mailbox":2490,"checkpoint":{"x":1390,"y":752},"platforms":[[0,480,489,"street"],[520,745,421,"roof"],[775,1010,347,"roof"],[1060,1320,417,"roof"],[1340,1610,752,"cellar"],[1600,1790,668,"cellar"],[1770,1980,578,"cellar"],[1940,2600,489,"street"]],"patrolSpeed":1.7,"pursuit":36,"wall":{"x":1492,"end":1536,"top":520,"bottom":752},"orb":{"x":2050,"y":451},"mail":[[330,452],[877,310],[1570,715],[624,387],[1840,546],[1210,385]],"enemies":[["bat",660,373,27],["wisp",920,311,24],["bat",1170,367,42],["hound",2330,462,99]]},{"name":"Bellmaker’s Rooftops","end":2800,"mailbox":2690,"checkpoint":{"x":1330,"y":336},"platforms":[[0,350,489,"street"],[405,625,414,"roof"],[690,925,339,"roof"],[985,1200,260,"roof"],[1260,1510,336,"roof"],[1570,1780,260,"roof"],[1840,2035,340,"roof"],[2090,2320,414,"roof"],[2370,2800,489,"street"]],"patrolSpeed":1.85,"pursuit":40,"wall":{"x":1420,"end":1470,"top":176,"bottom":336},"orb":{"x":2110,"y":377},"mail":[[266,456],[827,306],[1090,227],[1680,226],[2490,456],[1965,306],[2220,382]],"enemies":[["bat",535,360,32],["wisp",854,295,30],["bat",1365,281,38],["wisp",1930,298,30],["hound",2590,462,98]]},{"name":"Raven’s Belfry","end":3080,"mailbox":2970,"checkpoint":{"x":1680,"y":752},"platforms":[[0,401,489,"street"],[470,642,415,"roof"],[707,893,337,"roof"],[964,1150,260,"roof"],[1240,1425,320,"roof"],[1480,1610,408,"roof"],[1633,1880,752,"cellar"],[1951,2110,752,"cellar"],[2080,2260,658,"cellar"],[2220,2440,564,"cellar"],[2410,3080,489,"street"]],"patrolSpeed":2,"pursuit":45,"wall":{"x":1780,"end":1845,"top":540,"bottom":752},"orb":{"x":2500,"y":451},"mail":[[320,452],[1050,225],[2020,715],[560,381],[1340,286],[2590,455],[2310,530],[790,305]],"enemies":[["wisp",558,377,32],["bat",800,281,35],["wisp",1048,220,28],["bat",1350,263,38],["wisp",2036,711,24],["hound",2780,462,103]]}].map(level => ({
  ...level,
  required: level.mail.length,
  platforms: level.platforms.map(([x,end,y,type]) => ({x,end,y,type})),
  mail: level.mail.map(([x,y]) => ({x,y})),
}));
let ammo = 0, orbTaken = false, bolts = [], shotDelay = 0;
let levelIndex = 0, level = levels[0], enemies = [];
let health = 3, score = 0, entryScore = 0, invulnerable = 0, hitStun = 0;
const held = new Set();
let thumb = null;
let player, mode = 'title', checkpoint = false, collected = new Set();
let camera = 0, time = 0, last = 0;
let jumpBuffer = 0, coyote = 0, phase = 0, cooldown = 0;
let notice = '', noticeTime = 0;
const objective = document.querySelector('#route-objective');
const routeIntroDuration = 4000;
let routeIntro = '', routeIntroStart = 0;
const seenHints = new Set();
let batHintUntil = 0;

function updateObjective(now) {
  const elapsed = now - routeIntroStart;
  const active = mode === 'running' && elapsed >= 0 && elapsed < routeIntroDuration;
  objective.hidden = !active || Math.floor(elapsed / 500) % 2 !== 0;
}

function hintOnce(id, text) {
  if (seenHints.has(id)) return;
  seenHints.add(id);
  message(text);
}

function message(text) {
  notice = text;
  noticeTime = 2.5;
  status.value = text;
}

function spawn(atCellar) {
  bolts = [];
  player = { ...(atCellar ? level.checkpoint : { x: 75, y: 489 }), vx: 0, vy: 0, grounded: true, facing: 1 };
  camera = Math.max(0, player.x - 200);
  setPhase(0);
  cooldown = jumpBuffer = coyote = hitStun = 0;
}

function startRun(index = 0, carriedScore = 0) {
  mazeControls(false);
  levelIndex = index;
  level = levels[index];
  score = entryScore = carriedScore;
  health = 3;
  orbTaken = false;
  shotDelay = 0;
  setAmmo(0);
  invulnerable = 0;
  enemies = level.enemies.map(([type, home, height, range], i) => {
    // Preserve the first rooftop bounce. Other slots vary inside their safe spans.
    const rooftopHelper = index === 0 && i === 0;
    const offset = rooftopHelper ? 0 : Math.round((Math.random() * 2 - 1) * 36);
    const x = home + offset;
    const y = height + (type === 'hound' || rooftopHelper ? 0 : Math.round(Math.random() * 16 - 8));
    return { type, x, y, range, i, defeated: false, position: x, state: 'idle', timer: 0, facing: -1 };
  });
  checkpoint = false;
  collected = new Set();
  clearInput();
  spawn(false);
  mode = 'running';
  panel.hidden = true;
  document.querySelector('#route-menu').hidden = false;
  document.querySelector('#dispatch').hidden = true;
  thumbZone.hidden = gamepad.hidden = false;
  music.play(index % 3);
  routeIntro = 'Find ' + level.required + (level.required === 1 ? ' letter' : ' letters');
  seenHints.clear();
  batHintUntil = 0;
  routeIntroStart = performance.now();
  objective.textContent = routeIntro;
  objective.hidden = false;
  noticeTime = 0;
  status.value = level.name + '. ' + routeIntro;
}

function requestJump() {
  if (mode === 'running') jumpBuffer = .14;
}

function setPhase(duration) {
  const wasActive = phase > 0;
  phase = Math.max(0, duration);
  if (wasActive !== (phase > 0)) music.slip(phase > 0);
}

function usePhase() {
  if (mode !== 'running' || cooldown > 0) return;
  setPhase(.62);
  cooldown = 1.15;
}

function setAmmo(count) {
  ammo = count;
  shootButton.hidden = ammo === 0;
  shootButton.querySelector('small').textContent = String(ammo);
  shootButton.setAttribute('aria-label', 'Shoot, ' + ammo + ' shots left');
}

function shoot() {
  if (mode !== 'running' || ammo === 0 || shotDelay > 0) return;
  setAmmo(ammo - 1);
  shotDelay = .23;
  bolts.push({ x: player.x, y: player.y - 32, velocity: player.facing * 465, life: .70 });
  music.shot();
}

function updateBolts(dt) {
  shotDelay -= dt;
  bolts = bolts.filter(bolt => {
    const next = bolt.x + bolt.velocity * dt;
    const min = Math.min(bolt.x, next), max = Math.max(bolt.x, next);
    const wall = level.wall;
    if (bolt.y > wall.top && bolt.y < wall.bottom && max >= wall.x && min <= wall.end) return false;
    const target = enemies.find(enemy => {
      const x = enemyX(enemy);
      // The first chimney bat is the route's rooftop springboard.
      return !enemy.defeated && !(levelIndex === 0 && enemy.i === 0) &&
        x >= min - 23 && x <= max + 23 && Math.abs(bolt.y - enemy.y - 9) < 24;
    });
    if (target) {
      defeatEnemy(target, 'Spirit shot');
      return false;
    }
    bolt.x = next;
    bolt.life -= dt;
    return bolt.life > 0;
  });
}

function defeatEnemy(enemy, label) {
  enemy.defeated = true;
  music.defeat();
  if (!enemy.scored) {
    enemy.scored = true;
    score += 150;
    label += ' · +150';
  }
  message(label);
}

function updateHound(enemy, dt) {
  const playerDistance = player.x - enemy.position;
  enemy.timer -= dt;
  if (enemy.state === 'idle' && Math.abs(playerDistance) < 148 && Math.abs(player.y - 489) < 75) {
    enemy.facing = Math.sign(playerDistance) || -1;
    enemy.state = 'warning';
    enemy.timer = [.55, .43, .32, .30, .27, .24][levelIndex];
  } else if (enemy.state === 'warning' && enemy.timer <= 0) {
    enemy.state = 'charging';
    enemy.timer = .65;
  } else if (enemy.state === 'charging') {
    const next = enemy.position + enemy.facing * [185, 235, 285, 305, 325, 345][levelIndex] * dt;
    enemy.position = Math.max(enemy.x - enemy.range, Math.min(enemy.x + enemy.range, next));
    if (enemy.position !== next || enemy.timer <= 0) {
      enemy.state = 'recovering';
      enemy.timer = .8;
    }
  } else if (enemy.state === 'recovering' && enemy.timer <= 0) {
    enemy.state = 'idle';
  }
}

function enemyX(enemy) {
  if (enemy.type === 'hound') return enemy.position;
  const patrol = Math.sin(time * (enemy.type === 'bat' ? 1.8 : 2.4) * level.patrolSpeed + enemy.i) * enemy.range;
  const distance = player.x - enemy.x;
  const following = enemy.type === 'wisp' && Math.abs(player.y - enemy.y) < 95 && Math.abs(distance) < 145;
  const approach = following ? Math.sign(distance) * level.pursuit * Math.sin(Math.PI * Math.abs(distance) / 145) : 0;
  return enemy.x + patrol + approach;
}

function showResult(title, detail, label, next) {
  mode = 'done';
  setPhase(0);
  music.stop();
  heading.textContent = title;
  instructions.textContent = detail;
  start.textContent = label;
  start.onclick = next;
  thumbZone.hidden = gamepad.hidden = true;
  clearInput();
  panel.hidden = false;
  start.focus({preventScroll:true});
  status.value = title;
}

function damage(pit, enemy) {
  if (invulnerable > 0 && !pit) return;
  health--;
  music.hit();
  if (!health) {
    showResult('Out of hearts', 'Score: ' + score.toLocaleString() + '. Retry this route with three hearts.',
      'Retry level', () => startRun(levelIndex, entryScore));
    return;
  }
  if (pit) spawn(checkpoint);
  else {
    player.vx = player.x < enemy ? -240 : 240;
    player.vy = -210;
    player.grounded = false;
    hitStun = .2;
  }
  invulnerable = 1.15;
  message(health + (health === 1 ? ' heart left' : ' hearts left'));
}

function tick(dt) {
  const p = player;
  const { wall, platforms, mail } = level;
  time += dt;
  for (const enemy of enemies) {
    if (enemy.defeated) {
      const margin = enemy.range + level.pursuit + 64;
      if (enemy.x + margin < camera || enemy.x - margin > camera + viewWidth) {
        enemy.defeated = false;
        enemy.position = enemy.x;
        enemy.state = 'idle';
        enemy.timer = 0;
        enemy.facing = -1;
      }
    } else if (enemy.type === 'hound') {
      updateHound(enemy, dt);
    }
  }
  jumpBuffer -= dt;
  coyote = p.grounded ? .085 : coyote - dt;
  if (phase > 0) setPhase(phase - dt);
  cooldown -= dt;
  invulnerable -= dt;
  hitStun -= dt;
  noticeTime -= dt;
  if (levelIndex === 0 && !seenHints.has('bat') && p.x >= 125 && p.x < 660 && !enemies[0].defeated) {
    seenHints.add('bat');
    batHintUntil = time + 4;
  }
  updateBolts(dt);
  const keyboard = Number(held.has('right')) - Number(held.has('left'));
  const direction = keyboard || stick?.direction || thumb?.direction || 0;
  if (direction) p.facing = Math.sign(direction);
  if (hitStun <= 0) p.vx += (direction * 223 - p.vx) * Math.min(1, dt * 15);
  if (jumpBuffer > 0 && coyote > 0) {
    p.vy = -472;
    p.grounded = false;
    jumpBuffer = coyote = 0;
  }
  const next = Math.max(24, Math.min(level.end - 25, p.x + p.vx * dt));
  const overlaps = x => x + 16 > wall.x && x - 16 < wall.end;
  if (phase <= 0 && p.y > wall.top && p.y - 52 < wall.bottom && overlaps(next) && !overlaps(p.x)) {
    p.vx = 0;
    hintOnce('slip', 'Press Slip to pass through.');
  } else p.x = next;
  const oldY = p.y;
  p.vy += 1010 * dt;
  p.y += p.vy * dt;
  p.grounded = false;
  if (p.vy >= 0) {
    const stomped = enemies.find(enemy => !enemy.defeated && Math.abs(p.x - enemyX(enemy)) < 29 &&
      oldY <= enemy.y && p.y >= enemy.y);
    if (stomped) {
      p.y = stomped.y;
      p.vy = -642;
      defeatEnemy(stomped, stomped.type === 'bat' ? 'Bat bounce' : stomped.type === 'hound' ? 'Hound stomp' : 'Wisp stomp');
    } else {
      const landing = platforms.find(s => p.x + 11 > s.x && p.x - 11 < s.end && oldY <= s.y && p.y >= s.y);
      if (landing) {
        p.y = landing.y;
        p.vy = 0;
        p.grounded = true;
      }
    }
  }
  if (phase <= 0) {
    const enemy = enemies.find(e => !e.defeated && Math.abs(p.x - enemyX(e)) < 26 &&
      p.y > e.y + 5 && p.y - 49 < e.y + 22);
    if (enemy) damage(false, enemyX(enemy));
    if (mode !== 'running') return;
  }
  if (!checkpoint && p.y === level.checkpoint.y && p.grounded && Math.abs(p.x - level.checkpoint.x) < 155) {
    checkpoint = true;
    message('Route checkpoint');
  }
  if (p.y > 870) {
    damage(true);
    return;
  }
  if (!orbTaken && Math.abs(p.x - level.orb.x) < 30 && Math.abs(p.y - 32 - level.orb.y) < 35) {
    orbTaken = true;
    music.orb();
    setAmmo(5);
    message('Spirit Orb · 5 shots');
  }
  mail.forEach((letter, i) => {
    if (!collected.has(i) && Math.abs(p.x - letter.x) < 31 && Math.abs(p.y - 31 - letter.y) < 34) {
      collected.add(i);
      music.pickup();
      score += 100;
      message('Lost letter · +100');
    }
  });
  if (Math.abs(p.x - level.mailbox) < 22 && p.y > 434 && p.y <= 490) {
    const missing = (level.required ?? 0) - collected.size;
    if (missing > 0) {
      checkpoint = false;
      spawn(false);
      message('Return trip · Find ' + missing + (missing === 1 ? ' more letter' : ' more letters'));
      return;
    }
    score += 500;
    const lastLevel = levelIndex === levels.length - 1;
    if(lastLevel && !testing){
      showResult('Mail delivered!', 'A mysterious portal has opened…', 'Enter the Phantom Maze', () => startMaze(score));
      music.delivery();
      return;
    }
    showResult(lastLevel ? 'All routes delivered!' : 'Mail delivered!',
      level.name + ' · +500 delivery points · Score ' + score.toLocaleString(),
      testing || lastLevel ? 'Back to dispatch' : 'Next level', testing || lastLevel ? openDispatch : () => startRun(levelIndex + 1, score));
    music.delivery();
  }
  const desired = Math.max(0, Math.min(level.end - viewWidth, p.x - 188));
  camera += (desired - camera) * Math.min(1, dt * 7);
}

function texture(x, y, width, height, sx, sy, sw, sh) {
  for (let offset = 0; offset < width; offset += sw) {
    const w = Math.min(sw, width - offset);
    ctx.drawImage(art, sx, sy, w, sh, x + offset, y, w, height);
  }
}

function envelope(x,y) {
  ctx.shadowColor = '#ffd775';
  ctx.shadowBlur = 15;
  ctx.fillStyle = '#ffe6a8';
  ctx.fillRect(x-14,y-9,28,18);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#a5683c';
  ctx.beginPath();
  ctx.moveTo(x-14,y-9);ctx.lineTo(x,y+2);ctx.lineTo(x+14,y-9);ctx.stroke();
}

// Atlas rectangles and draw offsets are centered on the gameplay hitboxes.
const enemyFrames = {
  hound: [
    { source: [93,246,391,291], box: [-35,-27,63,44] },
    { source: [34,605,480,267], box: [-42,-26,72,43] },
  ],
  bat: [
    { source: [565,274,465,214], box: [-40,-25,76,38] },
    { source: [562,592,432,283], box: [-51,-38,70,46] },
  ],
  wisp: [
    { source: [1122,236,226,274], box: [-29,-35,47,55] },
    { source: [1070,631,391,203], box: [-44,-23,66,35] },
  ],
};

function drawEnemy(enemy) {
  const x = enemyX(enemy);
  const hound = enemy.type === 'hound';
  const warning = enemy.state === 'warning';
  const flying = enemy.type === 'bat';
  const closeWisp = enemy.type === 'wisp' && level.pursuit > 0 &&
    Math.abs(player.x - x) < 130 && Math.abs(player.y - enemy.y) < 95;
  const action = hound ? enemy.state === 'charging' : flying ? Math.sin(time * 8 + enemy.i) > .45 : closeWisp;
  const facing = hound ? enemy.facing : Math.sign(player.x - x) || 1;
  const bob = hound ? (action ? Math.sin(time * 29) * 2 : 0) : Math.sin(time * 7 + enemy.i) * 2;
  const frame = enemyFrames[enemy.type][Number(action)];
  ctx.save();
  ctx.translate(x, enemy.y + 9 + bob);
  if (warning) write('!', 0, -29, 23, '#ffcf81');
  ctx.scale(facing, warning ? .78 : 1);
  ctx.drawImage(enemyArt, ...frame.source, ...frame.box);
  ctx.restore();
}


// Special stage: independent grid simulation; the six platform routes are untouched.
const mazeRows = [
 '###############',
 '#.............#',
 '#.###.###.###.#',
 '#o#...#.#...#o#',
 '#.#.###.###.#.#',
 '#.............#',
 '###.##...##.###',
 '#...#.....#...#',
 '#.#.#.###.#.#.#',
 '#.#.........#.#',
 '#.###.#.#.###.#',
 '#.....#.#.....#',
 '###.#.....#.###',
 '#o..#.###.#..o#',
 '#.#.........#.#',
 '#.###.###.###.#',
 '#.............#',
 '###############',
];
const mazeDirs = [[1,0],[-1,0],[0,1],[0,-1]];
const mazeKey = (x,y) => x+','+y;
const mazeOpen = (x,y) => !!mazeRows[y] && x>=0 && x<mazeRows[y].length && mazeRows[y][x]!=='#';
const mazeCell=35, mazeLeft=25.5, mazeTop=160;
let maze=null, mazeEntry=0, mazeSwipe=null;
const mazeStart=[7,14], mazeExit=mazeStart;
let portalTime=0;
const mazeHomes=[[5,5],[11,11],[7,7]];
function mazeActor(x,y,type){return {x,y,nx:x,ny:y,progress:0,dir:null,type,wait:0};}
function mazeResetActors(){
 maze.p=mazeActor(...mazeStart,'courier');
 maze.enemies=mazeHomes.map((home,i)=>mazeActor(...home,['bat','hound','wisp'][i]));
 maze.desired=null; maze.invuln=2; maze.ready=1.2;
}
function mazeControls(on){
 canvas.closest('main').classList.toggle('maze-mode',on);
 joystick.setAttribute('aria-label',on?'Lantern joystick. Move in four directions.':'Analog joystick. Drag left or right to move.');
}
function startMaze(carriedScore=0){
 mazeEntry=carriedScore; score=carriedScore; health=3;
 const letters=new Set(), orbs=new Set();
 mazeRows.forEach((row,y)=>[...row].forEach((c,x)=>{
  if(c==='o')orbs.add(mazeKey(x,y));
  if(c==='.' && ![mazeStart,...mazeHomes].some(([a,b])=>a===x&&b===y))letters.add(mazeKey(x,y));
 }));
 maze={letters,orbs,total:letters.size,power:0,letter:false,elapsed:0,notice:'',noticeTime:0};
 mazeResetActors(); clearInput(); mazeSwipe=null; setPhase(0); setAmmo(0);
 portalTime=0; mode='mazeIntro'; mazeControls(true); panel.hidden=true; objective.hidden=true;
 document.querySelector('#route-menu').hidden=false;
 document.querySelector('#dispatch').hidden=true;
 thumbZone.hidden=true; gamepad.hidden=true;
 music.stop(); status.value='Special level: The Phantom Maze. Collect every letter and return to the mailbox.';
}
function mazeDirection(dx,dy){if(mode==='maze'&&Math.max(Math.abs(dx),Math.abs(dy))>.14)maze.desired=Math.abs(dx)>=Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)];}
function mazeDistances(x,y){
 const dist=new Map([[mazeKey(x,y),0]]), queue=[[x,y]];
 for(let i=0;i<queue.length;i++){
  const [a,b]=queue[i], d=dist.get(mazeKey(a,b));
  for(const [dx,dy] of mazeDirs){const u=a+dx,v=b+dy,k=mazeKey(u,v);if(mazeOpen(u,v)&&!dist.has(k)){dist.set(k,d+1);queue.push([u,v]);}}
 }return dist;
}
function mazeEnemyDir(e,i){
 const choices=mazeDirs.filter(([dx,dy])=>mazeOpen(e.x+dx,e.y+dy));
 if(!choices.length)return null;
 const nonReverse=choices.filter(([dx,dy])=>!e.dir||dx!==-e.dir[0]||dy!==-e.dir[1]);
 const options=nonReverse.length?nonReverse:choices;
 const dist=mazeDistances(maze.p.nx,maze.p.ny);
 const value=([dx,dy])=>dist.get(mazeKey(e.x+dx,e.y+dy))??999;
 // Distinct chase styles: hound pursues, bat sometimes wanders, wisp alternates.
 if(!maze.power && ((i===0&&Math.random()<.25)||(i===2&&Math.floor(maze.elapsed/5)%2===1)))return options[Math.floor(Math.random()*options.length)];
 return options.sort((a,b)=>maze.power?value(b)-value(a):value(a)-value(b))[0];
}
function mazeMove(a,dt,speed,choose,onArrival){
 let budget=dt*speed;
 while(budget>0){
  if(a.x===a.nx&&a.y===a.ny){
   const d=choose(); if(!d||!mazeOpen(a.x+d[0],a.y+d[1]))return;
   a.dir=d; a.nx=a.x+d[0];a.ny=a.y+d[1];a.progress=0;
  }
  const step=Math.min(budget,1-a.progress);a.progress+=step;budget-=step;
  if(a.progress>=1-1e-8){a.x=a.nx;a.y=a.ny;a.progress=0;if(onArrival&&onArrival()===false)return;}
 }
}
function mazePos(a){return [a.x+(a.nx-a.x)*a.progress,a.y+(a.ny-a.y)*a.progress];}
function mazeNotice(text){maze.notice=text;maze.noticeTime=2;status.value=text;}
function mazeFinish(won){
 mode='mazeDone';music.stop();clearInput();mazeControls(false);gamepad.hidden=true;
 heading.textContent=won?'All routes delivered!':'Out of hearts';
 instructions.textContent=won?'All letters delivered safely. Score: '+score.toLocaleString():'Retry The Phantom Maze with three hearts.';
 start.textContent=won?'Back to dispatch':'Retry special stage';
 start.onclick=won?openDispatch:()=>startMaze(mazeEntry);
 panel.hidden=false;status.value=heading.textContent;
 if(won)music.delivery();
}
function mazeCollect(){
 const k=mazeKey(maze.p.x,maze.p.y);
 if(maze.letters.delete(k)){score+=10;music.pickup();if(!maze.letters.size)mazeNotice('All letters found! Return to the mailbox.');}
 if(maze.orbs.delete(k)){maze.power=8;music.orb();mazeNotice('Spirit power · Chase enemies!');}
 if(!maze.letters.size&&k===mazeKey(...mazeExit)){maze.letter=true;score+=500;mazeFinish(true);return false;}
}
function tickMaze(dt){
 maze.elapsed+=dt;maze.power=Math.max(0,maze.power-dt);maze.invuln=Math.max(0,maze.invuln-dt);maze.noticeTime-=dt;
 if(maze.ready>0){maze.ready-=dt;return;}
 const p=maze.p;
 mazeMove(p,dt,4.3,()=>[maze.desired,p.dir].find(d=>d&&mazeOpen(p.x+d[0],p.y+d[1])),mazeCollect);
 if(mode!=='maze')return;
 maze.enemies.forEach((e,i)=>{if(e.wait>0){e.wait-=dt;return;}mazeMove(e,dt,maze.power?2.0:[2.65,3.05,2.8][i],()=>mazeEnemyDir(e,i));});
 const [px,py]=mazePos(p);
 for(let i=0;i<maze.enemies.length;i++){
  const e=maze.enemies[i];if(e.wait>0)continue;const [x,y]=mazePos(e);
  if(Math.hypot(px-x,py-y)>.64)continue;
  if(maze.power>0){score+=200;music.defeat();maze.enemies[i]=mazeActor(...mazeHomes[i],e.type);maze.enemies[i].wait=3;}
  else if(maze.invuln<=0){health--;music.hit();if(!health){mazeFinish(false);return;}mazeResetActors();mazeNotice(health+' hearts left');return;}
 }
}
function drawMaze(){
 ctx.drawImage(newWorldArt,0,0,newWorldArt.naturalWidth/3,newWorldArt.naturalHeight,0,0,576,892);
 ctx.fillStyle='#0b0714c9';ctx.fillRect(0,0,576,892);
 for(let y=0;y<mazeRows.length;y++)for(let x=0;x<mazeRows[y].length;x++){
  const left=mazeLeft+x*mazeCell,top=mazeTop+y*mazeCell,c=mazeRows[y][x];
  ctx.fillStyle='#151024';ctx.fillRect(left,top,mazeCell,mazeCell);
  if(c==='#'){ctx.drawImage(art,220,623,36,35,left,top,mazeCell,mazeCell);ctx.strokeStyle='#926b9a';ctx.lineWidth=.65;ctx.strokeRect(left+.5,top+.5,mazeCell-1,mazeCell-1);}
  else if(maze.letters.has(mazeKey(x,y))){ctx.save();ctx.translate(left+17.5,top+17.5);ctx.scale(.48,.48);envelope(0,0);ctx.restore();}
  else if(maze.orbs.has(mazeKey(x,y))){ctx.shadowColor='#7deaff';ctx.shadowBlur=10;ctx.fillStyle='#b9f7ff';ctx.beginPath();ctx.arc(left+17.5,top+17.5,7,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;}
 }
 const center=(x,y)=>[mazeLeft+(x+.5)*mazeCell,mazeTop+(y+.5)*mazeCell];
 const [mx,my]=center(...mazeExit);ctx.globalAlpha=maze.letters.size?.55:1;ctx.drawImage(art,584,438,75,115,mx-12,my-17,24,35);ctx.globalAlpha=1;
 if(!maze.letters.size&&!maze.letter){ctx.strokeStyle='#ffdfa0';ctx.lineWidth=2;ctx.beginPath();ctx.arc(mx,my,16+2*Math.sin(maze.elapsed*6),0,Math.PI*2);ctx.stroke();}
 maze.enemies.forEach((e,i)=>{if(e.wait>0)return;const [x,y]=center(...mazePos(e));const f=enemyFrames[e.type][Number(Math.sin(maze.elapsed*9+i)>.35)];ctx.save();ctx.translate(x,y);ctx.scale(e.dir?.[0]===-1?-1:1,1);if(maze.power){ctx.globalAlpha=.65;ctx.shadowColor='#7deaff';ctx.shadowBlur=10;}const w=e.type==='bat'?42:36,h=e.type==='wisp'?39:32;ctx.drawImage(enemyArt,...f.source,-w/2,-h/2,w,h);ctx.restore();});
 const [px,py]=center(...mazePos(maze.p));ctx.save();ctx.translate(px,py);ctx.scale(maze.p.dir?.[0]===-1?-1:1,1);ctx.globalAlpha=maze.invuln>0&&Math.sin(maze.elapsed*24)>0?.45:1;ctx.shadowColor=maze.power?'#7deaff':'#c4a3ff';ctx.shadowBlur=maze.power?15:5;ctx.drawImage(ghost,-22,-20,44,40);ctx.restore();
 ctx.fillStyle='#160f26ec';ctx.fillRect(18,18,540,71);ctx.strokeStyle='#bd824d';ctx.strokeRect(18,18,540,71);
 write('SPECIAL STAGE',105,47,18);write('♥'.repeat(health)+'♡'.repeat(3-health),287,48,29);write('SCORE '+score.toLocaleString(),456,47,19);
 write('The Phantom Maze',143,74,19);write('LETTERS '+(maze.total-maze.letters.size)+' / '+maze.total,451,74,18);
 write(maze.noticeTime>0?maze.notice:maze.power>0?'Spirit power · '+Math.ceil(maze.power)+'s':maze.letters.size?'Collect all letters':'Return to the mailbox',288,812,21);
 write(maze.ready>0?'Get ready…':'Swipe or use joystick',385,849,18);
}

// Decorative lettering is confined to the special-stage introduction.
function spookyTitle(text,x,y,size){
 ctx.save();ctx.font='700 '+size+'px Papyrus, Georgia, serif';ctx.textAlign='center';
 ctx.lineJoin='round';ctx.strokeStyle='#40234d';ctx.lineWidth=3;
 ctx.shadowColor='#b477e8';ctx.shadowBlur=16;ctx.fillStyle='#ffe0a8';
 ctx.strokeText(text,x,y);ctx.fillText(text,x,y);ctx.restore();
}
function drawMazeIntro(){
 const t=portalTime, p=Math.min(1,t/2.4);
 ctx.fillStyle='#10091e';ctx.fillRect(0,0,576,892);
 if(t<2.4){
  ctx.save();ctx.translate(288,446);ctx.rotate(t*2.7);
  for(let arm=0;arm<4;arm++){
   ctx.beginPath();ctx.strokeStyle=['#a76ee7','#7359b9','#d0adff','#e6bd79'][arm];ctx.lineWidth=4;
   for(let j=0;j<=180;j++){const angle=j*.095+arm*Math.PI/2;const r=j*2.6*(.7+p*.5);const x=Math.cos(angle)*r,y=Math.sin(angle)*r;if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();
  }
  ctx.restore();
  // Use exactly the same extracted mailman sprite as regular gameplay.
  // Keep his face and mailbag upright and recognizable as he enters the vortex.
  ctx.save();ctx.translate(288,446);
  const orbit=62*Math.sin(Math.PI*p);ctx.translate(Math.cos(t*5)*orbit,Math.sin(t*5)*orbit);
  ctx.rotate(.18*Math.sin(t*5));const scale=1.65*Math.max(.025,1-p*p);ctx.scale(scale,scale);
  ctx.shadowColor='#c4a3ff';ctx.shadowBlur=18;
  ctx.drawImage(ghost,-ghost.width/2,-ghost.height/2);ctx.restore();
  write('Beyond the veil…',288,690,26);
 }else{
  spookyTitle('SPECIAL LEVEL',288,320,30);spookyTitle('The Phantom Maze',288,385,43);
  write('Collect every letter',288,480,25);write('Return to the mailbox',288,520,25);
  write('Avoid the creatures of the maze',288,575,21);
 }
}
function draw() {
  if(mode==='mazeIntro'){drawMazeIntro();return;}
  if(mode==='maze'||mode==='mazeDone'){drawMaze();return;}
  if (mode === 'title') {
    ctx.drawImage(backdrop,0,0);
    ctx.fillStyle='#252222';ctx.fillRect(270,142,86,34);
    write(levels.length + ' ROUTES', 313, 165, 16);
    drawGhost(408,421,performance.now());
    return;
  }
  // Use the selected painting as scenery. The original stone and shingle textures form the playable surfaces.
  const { wall, platforms, mail } = level;
  ctx.save();
  ctx.translate(0, 760 * (1 - zoom));
  ctx.scale(zoom, zoom);
  const drift = camera * .30;
  const offset = drift % W;
  const first = Math.floor(drift/W);
  for (let i=0;i<2;i++) {
    ctx.save();
    ctx.translate(i*W-offset,0);
    if ((first+i)%2) {ctx.translate(W,0);ctx.scale(-1,1);}
    const artForLevel = levelIndex < 3 ? routeArt : newWorldArt;
    const panelWidth = artForLevel.naturalWidth / 3;
    const sourceX = (levelIndex % 3) * panelWidth + 5;
    ctx.drawImage(artForLevel,sourceX,0,panelWidth-10,artForLevel.naturalHeight,0,-85,W,977);
    ctx.restore();
  }
  ctx.fillStyle='#100c253f';ctx.fillRect(0,-85,W,977);
  ctx.save();
  ctx.translate(-camera,0);
  for (const s of platforms) {
    if (s.end < camera || s.x > camera + viewWidth) continue;
    if (s.type==='roof') texture(s.x,s.y,s.end-s.x,32,478,302,61,25);
    else texture(s.x,s.y,s.end-s.x,s.type==='street'?37:25,150,550,113,37);
    ctx.fillStyle=s.type==='roof'?'#a88fad':'#d7b39a';
    ctx.fillRect(s.x,s.y,s.end-s.x,2);
  }
  texture(wall.x,wall.top,wall.end-wall.x,wall.bottom-wall.top,220,623,36,105);
  ctx.save();
  ctx.globalAlpha=.55+Math.sin(time*5)*.18;
  ctx.fillStyle='#6f3c9a60';ctx.fillRect(wall.x,wall.top,wall.end-wall.x,wall.bottom-wall.top);
  ctx.strokeStyle='#e1b5ff';ctx.lineWidth=2;ctx.strokeRect(wall.x,wall.top,wall.end-wall.x,wall.bottom-wall.top);
  ctx.restore();
  ctx.save();
  ctx.shadowColor = '#7deaff';
  ctx.shadowBlur = 14;
  ctx.fillStyle = '#b9f7ff';
  if (!orbTaken) {
    ctx.beginPath();
    ctx.arc(level.orb.x, level.orb.y + Math.sin(time * 5) * 5, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const bolt of bolts) {
    ctx.beginPath();
    ctx.ellipse(bolt.x, bolt.y, 13, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  enemies.forEach(enemy => { if (!enemy.defeated) drawEnemy(enemy); });
  mail.forEach((letter,i)=>{if(!collected.has(i))envelope(letter.x,letter.y+Math.sin(time*4+i)*5);});
  ctx.drawImage(art,584,438,75,115,level.mailbox-38,374,75,115);
  write('MAILBOX',level.mailbox,353,18);
  if (levelIndex === 0 && time < batHintUntil && player.x < 660 && !enemies[0].defeated) write('Jump onto the bat',465,366,19);
  else if (levelIndex === 0 && player.x >= 660) batHintUntil = 0;
  ctx.save();
  ctx.translate(player.x,player.y-36);
  ctx.scale(player.facing,1);
  ctx.globalAlpha=phase>0?.48:invulnerable>0&&Math.sin(time*27)>0?.35:1;
  ctx.drawImage(ghost,-36,-36,72,72);
  ctx.restore();
  ctx.restore();
  ctx.restore();
  ctx.fillStyle='#160f26ec';ctx.fillRect(18,18,540,71);
  write('LEVEL '+(levelIndex+1)+' / '+levels.length,98,47,20);
  write('♥'.repeat(health)+'♡'.repeat(3-health),287,48,29);
  write('SCORE '+score.toLocaleString(),456,47,20);
  write(level.name,115,74,17);
  const lettersTowardGoal = Math.min(collected.size, level.required);
  write('✉ ' + lettersTowardGoal + ' / ' + level.required, 451, 74, 18);
  if (noticeTime > 0) write(notice, W / 2, 155, 24);
}

function animate(now) {
  const dt=Math.min(.025,last?(now-last)/1000:0);
  last=now;
  if(mode==='running') tick(dt);
  else if(mode==='maze') tickMaze(dt);
  else if(mode==='mazeIntro'){portalTime+=dt;if(portalTime>=5.2){mode='maze';gamepad.hidden=false;music.play(3);}}
  draw();
  updateObjective(now);
  requestAnimationFrame(animate);
}

start.disabled=true;
const routes = document.querySelector('#routes');
levels.forEach((route, index) => routes.add(new Option((index + 1) + ' · ' + route.name, index)));
routes.add(new Option('Special stage · The Phantom Maze (Testing)', 'maze'));
let testing = false;
function openDispatch() {
  mode = 'title';
  mazeControls(false);
  setPhase(0); music.play(4); clearInput();
  panel.hidden = document.querySelector('#dispatch').hidden = false;
  thumbZone.hidden = gamepad.hidden = document.querySelector('#route-menu').hidden = true;
  heading.textContent = 'Midnight Dispatch';
  instructions.textContent = 'Move with the lantern, Jump over gaps and Slip through glowing walls. Collect the required letters and reach the mailbox.';
  start.textContent = 'Start delivery path';
  start.onclick = () => { testing = false; startRun(0); };
}
document.querySelector('#test-world').onclick = () => { testing = true; if(routes.value==='maze')startMaze();else startRun(Number(routes.value)); };
document.querySelector('#route-menu').onclick = openDispatch;
start.onclick = () => { testing = false; startRun(0); };
// The point where the thumb lands is neutral. Horizontal steering stays
// active during vertical gestures, so one thumb can run and jump together.
thumbZone.addEventListener('pointerdown', event => {
  if (mode !== 'running' || thumb || stick || event.button !== 0) return;
  thumbZone.setPointerCapture(event.pointerId);
  thumb = { id: event.pointerId, x: event.clientX, y: event.clientY,
    verticalAnchor: event.clientY, direction: 0, moved: false, started: performance.now() };
});
thumbZone.addEventListener('pointermove', event => {
  if (!thumb || thumb.id !== event.pointerId) return;
  const dx = event.clientX - thumb.x;
  const dy = event.clientY - thumb.verticalAnchor;
  if (Math.abs(dx) > 7 || Math.abs(event.clientY - thumb.y) > 7) thumb.moved = true;
  const strength = Math.min(1, Math.max(0, (Math.abs(dx) - 7) / 19));
  thumb.direction = Math.sign(dx) * strength;
  if (Math.abs(dy) >= 25) {
    thumb.verticalAnchor = event.clientY;
    if (dy < 0) requestJump();
    else usePhase();
  }
});
function finishThumb(event) {
  if (!thumb || thumb.id !== event.pointerId) return;
  const tap = event.type === 'pointerup' && !thumb.moved && performance.now() - thumb.started < 260;
  thumb = null;
  if (tap) requestJump();
}
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  thumbZone.addEventListener(type, finishThumb);
}
function drawStick(x, y) {
  joystick.style.setProperty('--stick-x', x + 'px');
  joystick.style.setProperty('--stick-y', y + 'px');
  const angle = x || y ? Math.atan2(y, x) : -Math.PI / 2;
  joystick.style.setProperty('--lamp-x', 50 + 35 * Math.cos(angle) + '%');
  joystick.style.setProperty('--lamp-y', 50 + 35 * Math.sin(angle) + '%');
}

function resetStick() {
  stick = null;
  drawStick(0, 0);
  joystick.classList.remove('is-held');
}

function clearInput() {
  held.clear();
  thumb = null;
  resetStick();
}

function steer(event) {
  const rect = joystick.getBoundingClientRect();
  const range = rect.width * .255;
  let x = (event.clientX - rect.left - rect.width / 2) / range;
  let y = (event.clientY - rect.top - rect.height / 2) / range;
  const limit = Math.max(1, Math.hypot(x, y));
  x /= limit;
  y /= limit;
  const deadZone = .14;
  stick.direction = Math.sign(x) * Math.max(0, (Math.abs(x) - deadZone) / (1 - deadZone));
  mazeDirection(x,y);
  drawStick(x * range, y * range);
}

joystick.addEventListener('pointerdown', event => {
  if ((mode !== 'running' && mode !== 'maze') || event.button !== 0) return;
  event.preventDefault();
  resetStick();
  thumb = null;
  joystick.setPointerCapture(event.pointerId);
  stick = { id: event.pointerId, direction: 0 };
  joystick.classList.add('is-held');
  steer(event);
});
joystick.addEventListener('pointermove', event => {
  if (stick?.id === event.pointerId) steer(event);
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  joystick.addEventListener(type, event => {
    if (stick?.id === event.pointerId) resetStick();
  });
}
for (const [id, action] of [['jump-control', requestJump], ['slip-control', usePhase], ['shoot-control', shoot]]) {
  const button = document.getElementById(id);
  button.addEventListener('pointerdown', event => { if (event.button === 0) action(); });
  button.addEventListener('click', event => { if (event.detail === 0) action(); });
}
document.addEventListener('visibilitychange', () => { if (document.hidden) clearInput(); });
const keys={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'jump',' ':'jump',x:'phase',z:'shoot'};
const actionFor=event=>keys[event.key]??keys[event.key.toLowerCase()];
window.addEventListener('keydown',event=>{
  if(mode==='maze'){const d={ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0],ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1]}[event.key]||null;if(d){event.preventDefault();mazeDirection(...d);}return;}
  const action=actionFor(event);
  if(mode!=='running'||!action)return;
  event.preventDefault();
  if(action==='jump'){if(!event.repeat)requestJump();}
  else if(action==='phase'){if(!event.repeat)usePhase();}
  else if(action==='shoot'){if(!event.repeat)shoot();}
  else held.add(action);
});
window.addEventListener('keyup',event=>held.delete(actionFor(event)));
window.addEventListener('blur', clearInput);
window.addEventListener('pageshow', clearInput);
for (const type of ['pointerup','pointercancel']) {
  window.addEventListener(type, event => {
    if (stick?.id === event.pointerId) resetStick();
    if (thumb?.id === event.pointerId) finishThumb(event);
  });
}
canvas.addEventListener('pointerdown',e=>{if(mode==='maze'&&e.button===0){canvas.setPointerCapture(e.pointerId);mazeSwipe={id:e.pointerId,x:e.clientX,y:e.clientY};}});
canvas.addEventListener('pointermove',e=>{if(mode==='maze'&&mazeSwipe?.id===e.pointerId){const dx=e.clientX-mazeSwipe.x,dy=e.clientY-mazeSwipe.y;if(Math.hypot(dx,dy)>12){mazeDirection(dx,dy);mazeSwipe.x=e.clientX;mazeSwipe.y=e.clientY;}}});
for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(mazeSwipe?.id===e.pointerId)mazeSwipe=null;});
const gameSurface = canvas.closest('main');
for (const type of ['selectstart', 'contextmenu']) {
  gameSurface.addEventListener(type, event => {
    if (!event.target.closest('select')) event.preventDefault();
  });
}
document.addEventListener('gesturestart', event => {
  if (mode === 'running' || mode === 'maze') event.preventDefault();
}, {passive:false});
let menuAudioGesture=false;
document.addEventListener('pointerdown',()=>{if(!menuAudioGesture&&mode==='title'){menuAudioGesture=true;music.play(4);}}, {once:true});
musicButton.addEventListener('click', () => {
  const muted = music.toggle();
  musicButton.textContent = muted ? 'Music off' : 'Music on';
  musicButton.setAttribute('aria-pressed', String(muted));
});
Promise.all([art.decode(), routeArt.decode(), newWorldArt.decode(), enemyArt.decode()]).then(()=>{
  prepareArt();
  start.disabled=false;
  music.play(4);
  requestAnimationFrame(animate);
}).catch(()=>{instructions.textContent='The artwork could not load. Reopen this file in a browser.';});
