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
const levels = [
  {
    name: 'Lantern Lane', orb: { x: 806, y: 450 }, patrolSpeed: .86, pursuit: 0, end: 2240, mailbox: 2130, checkpoint: { x: 1225, y: 752 },
    platforms: [
      [0,1165,489,'street'], [552,848,296,'roof'], [1175,1500,752,'cellar'],
      [1490,1620,675,'cellar'], [1610,1850,590,'cellar'], [1710,2240,489,'street'],
    ],
    wall: { x: 1344, end: 1380, top: 545, bottom: 752 },
    mail: [[305,455],[692,259],[1430,713]],
    enemies: [['bat',464,420,0],['hound',1010,462,88],['bat',1960,409,30],['wisp',795,245,26]],
  },
  {
    name: 'Rooftop Row', orb: { x: 1900, y: 450 }, patrolSpeed: 1.24, pursuit: 18, end: 2310, mailbox: 2200, checkpoint: { x: 1360, y: 752 },
    platforms: [
      [0,560,489,'street'], [480,728,396,'roof'], [677,924,307,'roof'],
      [880,1150,397,'roof'], [1060,1320,489,'street'], [1335,1595,752,'cellar'],
      [1550,1760,669,'cellar'], [1710,1930,581,'cellar'], [1845,2310,489,'street'],
    ],
    wall: { x: 1450, end: 1485, top: 540, bottom: 752 },
    mail: [[263,452],[798,273],[1520,713]],
    enemies: [['wisp',360,450,36],['bat',610,345,28],['bat',1010,335,40],['hound',2040,462,118]],
  },
  {
    name: 'Hollow Crossing', orb: { x: 2120, y: 450 }, patrolSpeed: 1.60, pursuit: 32, end: 2520, mailbox: 2420, checkpoint: { x: 1250, y: 752 },
    platforms: [
      [0,450,489,'street'], [505,760,489,'street'], [748,990,412,'roof'],
      [946,1200,489,'street'], [1218,1480,752,'cellar'], [1540,1735,752,'cellar'],
      [1700,1910,666,'cellar'], [1870,2115,577,'cellar'], [2020,2520,489,'street'],
    ],
    wall: { x: 1372, end: 1410, top: 540, bottom: 752 },
    mail: [[328,453],[870,377],[1610,713]],
    enemies: [['bat',380,414,23],['wisp',655,450,42],['bat',1040,407,38],['wisp',1650,711,27],['hound',2260,462,118]],
  },
].map(level => ({
  ...level,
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
  thumbZone.hidden = gamepad.hidden = false;
  music.play(index);
  message(level.name);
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
      target.defeated = true;
      music.defeat();
      score += 150;
      message('Spirit shot · +150');
      return false;
    }
    bolt.x = next;
    bolt.life -= dt;
    return bolt.life > 0;
  });
}

function updateHound(enemy, dt) {
  const playerDistance = player.x - enemy.position;
  enemy.timer -= dt;
  if (enemy.state === 'idle' && Math.abs(playerDistance) < 148 && Math.abs(player.y - 489) < 75) {
    enemy.facing = Math.sign(playerDistance) || -1;
    enemy.state = 'warning';
    enemy.timer = [.55, .43, .32][levelIndex];
  } else if (enemy.state === 'warning' && enemy.timer <= 0) {
    enemy.state = 'charging';
    enemy.timer = .65;
  } else if (enemy.state === 'charging') {
    const next = enemy.position + enemy.facing * [185, 235, 285][levelIndex] * dt;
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
    if (!enemy.defeated && enemy.type === 'hound') updateHound(enemy, dt);
  }
  jumpBuffer -= dt;
  coyote = p.grounded ? .085 : coyote - dt;
  if (phase > 0) setPhase(phase - dt);
  cooldown -= dt;
  invulnerable -= dt;
  hitStun -= dt;
  noticeTime -= dt;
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
    if (noticeTime <= 0) message('Press Slip to pass through.');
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
      stomped.defeated = true;
      music.defeat();
      score += 150;
      message((stomped.type === 'bat' ? 'Bat bounce' : stomped.type === 'hound' ? 'Hound stomp' : 'Wisp stomp') + ' · +150');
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
    message('Cellar checkpoint');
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
    score += 500;
    const lastLevel = levelIndex === levels.length - 1;
    showResult(lastLevel ? 'All routes delivered!' : 'Mail delivered!',
      level.name + ' · +500 delivery points · Score ' + score.toLocaleString(),
      lastLevel ? 'Play again' : 'Next level', lastLevel ? () => startRun() : () => startRun(levelIndex + 1, score));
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

function draw() {
  if (mode === 'title') {
    ctx.drawImage(backdrop,0,0);
    ctx.fillStyle='#252222';ctx.fillRect(270,142,86,34);
    write('0 / 3',313,171,33);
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
    const panelWidth = routeArt.naturalWidth / 3;
    const sourceX = levelIndex * panelWidth + 5;
    ctx.drawImage(routeArt,sourceX,0,panelWidth-10,routeArt.naturalHeight,0,-85,W,977);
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
  if (levelIndex === 0 && player.x < 660 && !enemies[0].defeated) write('Jump onto the bat',465,366,19);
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
  write('✉ '+collected.size+' / 3',451,74,18);
  if(noticeTime>0) write(notice, W/2,113,24);
}

function animate(now) {
  const dt=Math.min(.025,last?(now-last)/1000:0);
  last=now;
  if(mode==='running') tick(dt);
  draw();
  requestAnimationFrame(animate);
}

start.disabled=true;
start.onclick=()=>startRun();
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
  drawStick(x * range, y * range);
}

joystick.addEventListener('pointerdown', event => {
  if (mode !== 'running' || stick || event.button !== 0) return;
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
musicButton.addEventListener('click', () => {
  const muted = music.toggle();
  musicButton.textContent = muted ? 'Music off' : 'Music on';
  musicButton.setAttribute('aria-pressed', String(muted));
});
Promise.all([art.decode(), routeArt.decode(), enemyArt.decode()]).then(()=>{
  prepareArt();
  start.disabled=false;
  requestAnimationFrame(animate);
}).catch(()=>{instructions.textContent='The artwork could not load. Reopen this file in a browser.';});
