const mailBossArt=new Image();mailBossArt.src='./assets/mail-boss.png';
const raceArt={};for(const n of ["player","bat","bone","road"]){raceArt[n]=new Image();raceArt[n].src={player:"./assets/race-player.png",bat:"./assets/race-bat.png",bone:"./assets/race-bone.png",road:"./assets/race-road.png"}[n];}
raceArt.vampire=new Image();raceArt.vampire.src='./assets/race-vampire.png';
raceArt.frankenstein=new Image();raceArt.frankenstein.src='./assets/race-frankenstein.png';
raceArt.mummy=new Image();raceArt.mummy.src='./assets/race-mummy.png';
raceArt.pumpkin=new Image();raceArt.pumpkin.src='./assets/race-pumpkin.png';
raceArt.raven=new Image();raceArt.raven.src='./assets/race-raven.png';
raceArt.gargoyle=new Image();raceArt.gargoyle.src='./assets/race-gargoyle.png';
raceArt.lamp=new Image();raceArt.lamp.src='./assets/race-lamp.png';
raceArt.grave=new Image();raceArt.grave.src='./assets/race-grave.png';
raceArt.sky=new Image();raceArt.sky.src='./assets/race-sky.png';
const realmArt=new Image();realmArt.src='./assets/shattered-realm.png';
const railwayArt=new Image();railwayArt.src='./assets/midnight-railway.png';
const chapterFiveArt=new Image();chapterFiveArt.src='./assets/chapter-five-worlds.png';
const gargoyleArt=new Image();gargoyleArt.src='./assets/gargoyle.png';
const chandelierArt=new Image();chandelierArt.src='./assets/chandelier.png';
'use strict';
const skullArt=new Image();skullArt.src='./assets/spectral-skull.png';
const pangBG=new Image();pangBG.src='./assets/pang-bg.png';
const pangGhost=new Image();pangGhost.src='./assets/pang-ghost.png';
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

const mailboxArt=new Image();mailboxArt.src='./assets/mailbox.png';
const art = new Image();
art.src = './assets/original.png';
const routeArt = new Image();
routeArt.src = './assets/routes.png';
const newWorldArt = new Image();
newWorldArt.src = './assets/rooftop-worlds.png';
const chapterThreeArt = new Image();
chapterThreeArt.src = './assets/chapter-three-worlds.png';
const chapterFourArt = new Image();
chapterFourArt.src = './assets/chapter-four-worlds.png';
const enemyArt = new Image();
enemyArt.src = './assets/enemies.png';
const mazeBanner = new Image();
mazeBanner.src = './assets/maze-banner.png';
const wallBanner = new Image();
wallBanner.src = './assets/wall-banner.png';
const mazeStone = new Image();
mazeStone.src = './assets/maze-stone.png';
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

function fitWrite(text, x, y, size, maxWidth, minSize = 11, color = '#ffe2ab') {
  ctx.save();ctx.textAlign='center';ctx.font='700 '+size+'px Georgia, serif';
  while(size>minSize && (ctx.measureText(text)?.width ?? 0)>maxWidth){size--;ctx.font='700 '+size+'px Georgia, serif';}
  ctx.lineJoin='round';ctx.lineWidth=2;ctx.strokeStyle='rgba(7,9,17,.95)';ctx.strokeText(text,x,y,maxWidth);ctx.fillStyle=color;ctx.shadowColor='#080910';ctx.shadowBlur=2;ctx.fillText(text,x,y,maxWidth);ctx.restore();
}
const hudArt = {};
hudArt.heart=new Image();hudArt.heart.src='./assets/hud-heart.png';
hudArt.envelope=new Image();hudArt.envelope.src='./assets/hud-envelope.png';
hudArt.center=new Image();hudArt.center.src='./assets/hud-center.png';
hudArt.side=new Image();hudArt.side.src='./assets/hud-side.png';
function drawPlatformHUD(){
  // Original approved metalwork, with transparent glass and live counters.
  if(hudArt.center.naturalWidth){
    ctx.drawImage(hudArt.side,58,14,180,68);
    ctx.drawImage(hudArt.side,355,14,164,68);
    ctx.drawImage(hudArt.center,174,3,228,90);
    for(let i=0;i<3;i++){ctx.save();ctx.globalAlpha=i<health?1:.23;ctx.drawImage(hudArt.heart,87+i*25,29,23,24);ctx.restore();}
    ctx.drawImage(hudArt.envelope,410,29,27,24);
  }
  fitWrite('SCORE '+score.toLocaleString(),123,61,12,101,9,'#fff9eb');
  fitWrite('LEVEL '+(levelIndex+1),288,38,21,180,12,'#fff9eb');
  fitWrite(level.name,288,62,17,188,10,'#fff9eb');
  fitWrite(Math.min(collected.size,level.required)+' / '+level.required,469,48,20,67,12,'#fff9eb');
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
const levels = [{"name":"Lantern Lane","orb":{"x":806,"y":450},"patrolSpeed":0.86,"pursuit":0,"end":2240,"mailbox":2130,"checkpoint":{"x":1225,"y":752},"platforms":[[0,1165,489,"street"],[552,848,296,"roof"],[1175,1500,752,"cellar"],[1490,1620,675,"cellar"],[1610,1740,590,"cellar"],[1710,2240,489,"street"]],"wall":{"x":1344,"end":1380,"top":545,"bottom":752},"mail":[[305,455],[692,259],[1430,713]],"enemies":[["bat",464,420,0],["hound",1010,462,88],["bat",1555,623,30],["wisp",795,245,26]]},{"name":"Rooftop Row","orb":{"x":1580,"y":289},"patrolSpeed":1.24,"pursuit":18,"end":2310,"mailbox":2200,"checkpoint":{"x":1220,"y":251},"platforms":[[0,470,489,"street"],[430,700,410,"roof"],[650,890,330,"roof"],[850,1140,251,"roof"],[1200,1440,251,"roof"],[1500,1720,325,"roof"],[1760,1990,405,"roof"],[1950,2310,489,"street"]],"wall":{"x":1330,"end":1363,"top":130,"bottom":251},"mail":[[245,455],[1030,219],[1620,293],[570,378]],"enemies":[["wisp",570,369,26],["bat",1300,199,33],["hound",2070,462,80]]},{"name":"Hollow Crossing","orb":{"x":1490,"y":469},"patrolSpeed":1.6,"pursuit":32,"end":2520,"mailbox":2420,"checkpoint":{"x":460,"y":752},"platforms":[[0,360,489,"street"],[365,720,752,"cellar"],[770,1020,752,"cellar"],[980,1220,670,"cellar"],[1185,1410,587,"cellar"],[1375,1620,505,"cellar"],[1580,1780,424,"roof"],[1855,2060,424,"roof"],[2020,2520,489,"street"]],"wall":{"x":630,"end":672,"top":540,"bottom":752},"mail":[[260,452],[850,718],[1930,392],[1100,638],[1710,392]],"enemies":[["bat",520,701,34],["wisp",890,710,35],["bat",1270,535,38],["hound",2190,462,100]]},{"name":"Chimney Steps","end":2600,"mailbox":2490,"checkpoint":{"x":1390,"y":752},"platforms":[[0,480,489,"street"],[520,745,421,"roof"],[775,1010,347,"roof"],[1060,1320,417,"roof"],[1340,1610,752,"cellar"],[1600,1790,668,"cellar"],[1770,1980,578,"cellar"],[1940,2600,489,"street"]],"patrolSpeed":1.7,"pursuit":36,"wall":{"x":1492,"end":1536,"top":520,"bottom":752},"orb":{"x":2050,"y":451},"mail":[[330,452],[877,310],[1570,715],[624,387],[1840,546],[1210,385]],"enemies":[["bat",660,373,27],["wisp",920,311,24],["bat",1170,367,42],["hound",2330,462,99]]},{"name":"Bellmaker\u2019s Rooftops","end":2800,"mailbox":2690,"checkpoint":{"x":1330,"y":336},"platforms":[[0,350,489,"street"],[405,625,414,"roof"],[690,925,339,"roof"],[985,1200,260,"roof"],[1260,1510,336,"roof"],[1570,1780,260,"roof"],[1840,2035,340,"roof"],[2090,2320,414,"roof"],[2370,2800,489,"street"]],"patrolSpeed":1.85,"pursuit":40,"wall":{"x":1420,"end":1470,"top":176,"bottom":336},"orb":{"x":2110,"y":377},"mail":[[266,456],[827,306],[1090,227],[1680,226],[2490,456],[1965,306],[2220,382]],"enemies":[["bat",535,360,32],["wisp",854,295,30],["bat",1365,281,38],["wisp",1930,298,30],["hound",2590,462,98]]},{"name":"Raven\u2019s Belfry","end":3080,"mailbox":2970,"checkpoint":{"x":1680,"y":752},"platforms":[[0,401,489,"street"],[470,642,415,"roof"],[707,893,337,"roof"],[964,1150,260,"roof"],[1240,1425,320,"roof"],[1480,1610,408,"roof"],[1633,1880,752,"cellar"],[1951,2110,752,"cellar"],[2080,2260,658,"cellar"],[2220,2440,564,"cellar"],[2410,3080,489,"street"]],"patrolSpeed":2,"pursuit":45,"wall":{"x":1780,"end":1845,"top":540,"bottom":752},"orb":{"x":2500,"y":451},"mail":[[320,452],[1050,225],[2020,715],[560,381],[1340,286],[2590,455],[2310,530],[790,305]],"enemies":[["wisp",558,377,32],["bat",800,281,35],["wisp",1048,220,28],["bat",1350,263,38],["wisp",2036,711,24],["hound",2780,462,103]]},{"name":"The Forgotten Cemetery","end":3260,"mailbox":3150,"checkpoint":{"x":1550,"y":752},"patrolSpeed":2.05,"pursuit":48,"platforms":[[0,420,489,"street"],[475,710,416,"roof"],[760,1020,340,"roof"],[1070,1320,420,"roof"],[1370,1770,752,"cellar"],[1815,2050,675,"cellar"],[2095,2320,595,"cellar"],[2365,2600,515,"cellar"],[2640,3260,489,"street"]],"wall":{"x":1620,"end":1662,"top":535,"bottom":752},"orb":{"x":2450,"y":480},"mail":[[260,455],[590,382],[900,306],[1200,386],[1700,718],[1930,641],[2220,561],[2850,455]],"enemies":[["hound",320,462,65],["bat",610,365,30],["wisp",900,292,32],["bat",1510,698,35],["wisp",2180,550,32],["hound",2980,462,100]]},{"name":"The Hollow Woods","end":3510,"mailbox":3400,"checkpoint":{"x":1580,"y":340},"patrolSpeed":2.12,"pursuit":51,"platforms":[[0,390,489,"street"],[445,660,415,"roof"],[720,935,340,"roof"],[995,1210,264,"roof"],[1270,1470,340,"roof"],[1530,1790,340,"roof"],[1850,2070,415,"roof"],[2130,2330,340,"roof"],[2390,2610,415,"roof"],[2670,2890,489,"street"],[2940,3510,489,"street"]],"wall":{"x":1690,"end":1734,"top":155,"bottom":340},"orb":{"x":1970,"y":380},"mail":[[250,455],[550,381],[820,306],[1100,230],[1360,306],[1760,306],[2240,306],[2500,381],[2780,455],[3070,455]],"enemies":[["bat",560,365,30],["wisp",830,292,26],["bat",1100,210,30],["wisp",1600,294,28],["bat",2240,288,34],["hound",2780,462,65],["hound",3200,462,85]]},{"name":"The Clocktower of Shadows","end":3890,"mailbox":3780,"checkpoint":{"x":2040,"y":752},"patrolSpeed":2.2,"pursuit":54,"platforms":[[0,380,489,"street"],[435,650,413,"roof"],[705,920,335,"roof"],[975,1190,258,"roof"],[1245,1450,335,"roof"],[1505,1720,412,"roof"],[1775,1940,489,"roof"],[1980,2290,752,"cellar"],[2340,2560,674,"cellar"],[2610,2820,595,"cellar"],[2870,3080,516,"cellar"],[3130,3340,438,"roof"],[3390,3890,489,"street"]],"wall":{"x":2170,"end":2215,"top":540,"bottom":752},"orb":{"x":2980,"y":482},"mail":[[260,455],[540,379],[815,301],[1080,224],[1340,301],[1610,378],[2250,718],[2450,640],[2720,561],[2920,482],[3240,404],[3530,455]],"enemies":[["bat",540,360,32],["wisp",810,290,28],["bat",1090,205,30],["wisp",1600,367,30],["bat",2050,700,28],["wisp",2720,550,30],["bat",3230,385,30],["hound",3650,462,105]]},{"name":"The Haunted Manor","end":4055,"mailbox":3945,"checkpoint":{"x":2390,"y":752},"patrolSpeed":2.25,"pursuit":56,"platforms":[[0,380,489,"street"],[435,700,415,"roof"],[745,1025,340,"roof"],[1080,1330,265,"roof"],[1375,1640,340,"roof"],[1695,1975,415,"roof"],[2020,2270,489,"street"],[2325,2590,752,"cellar"],[2635,2915,675,"cellar"],[2970,3220,595,"cellar"],[3265,3530,515,"cellar"],[3585,4055,489,"street"]],"wall":{"x":2760,"end":2802,"top":495,"bottom":675},"orb":{"x":2445,"y":715},"mail":[[190,455],[567,381],[1205,231],[1507,306],[1835,381],[2145,455],[2457,718],[2775,641],[3095,561],[3397,481]],"enemies":[["bat",525,363,27],["wisp",1170,213,27],["bat",1785,363,27],["wisp",2415,700,27],["bat",3060,543,27],["hound",3745,462,75]]},{"name":"The Blackwater Docks","end":4380,"mailbox":4270,"checkpoint":{"x":2700,"y":675},"patrolSpeed":2.32,"pursuit":59,"platforms":[[0,380,489,"street"],[435,700,415,"roof"],[745,1025,489,"street"],[1080,1330,415,"roof"],[1375,1640,340,"roof"],[1695,1975,415,"roof"],[2020,2270,489,"street"],[2325,2590,752,"cellar"],[2635,2915,675,"cellar"],[2970,3220,595,"cellar"],[3265,3530,515,"cellar"],[3585,3865,438,"roof"],[3910,4380,489,"street"]],"wall":{"x":3095,"end":3137,"top":415,"bottom":595},"orb":{"x":2755,"y":638},"mail":[[190,455],[567,381],[880,455],[1205,381],[1507,306],[1835,381],[2145,455],[2457,718],[2775,641],[3095,561],[3397,481],[3725,404]],"enemies":[["bat",525,363,27],["wisp",1170,363,27],["bat",1785,363,27],["wisp",2415,700,27],["bat",3060,543,27],["wisp",3675,386,27],["hound",4070,462,75]]},{"name":"The Castle of Lost Souls","end":4685,"mailbox":4575,"checkpoint":{"x":3035,"y":752},"patrolSpeed":2.39,"pursuit":62,"platforms":[[0,380,489,"street"],[435,700,414,"roof"],[745,1025,338,"roof"],[1080,1330,262,"roof"],[1375,1640,338,"roof"],[1695,1975,414,"roof"],[2020,2270,338,"roof"],[2325,2590,414,"roof"],[2635,2915,489,"street"],[2970,3220,752,"cellar"],[3265,3530,674,"cellar"],[3585,3865,595,"cellar"],[3910,4160,515,"cellar"],[4215,4685,489,"street"]],"wall":{"x":3390,"end":3432,"top":494,"bottom":674},"orb":{"x":3090,"y":715},"mail":[[190,455],[567,380],[880,304],[1205,228],[1507,304],[1835,380],[2145,304],[2457,380],[2775,455],[3095,718],[3397,640],[3725,561],[4035,481],[4450,455]],"enemies":[["bat",525,362,27],["wisp",1170,210,27],["bat",1785,362,27],["wisp",2415,362,27],["bat",3060,700,27],["wisp",3675,543,27],["hound",4375,462,75]]},{"name":"The Abandoned Asylum","end":3700,"mailbox":3610,"checkpoint":{"x":1975,"y":715},"patrolSpeed":2.45,"pursuit":65,"platforms":[[0,310,489,"street"],[375,575,425,"roof"],[650,835,350,"roof"],[900,1075,420,"roof"],[1145,1375,489,"street"],[1440,1625,565,"cellar"],[1700,1870,640,"cellar"],[1940,2170,715,"cellar"],[2245,2445,640,"cellar"],[2515,2690,565,"cellar"],[2765,2965,490,"cellar"],[3035,3225,415,"roof"],[3300,3700,489,"street"]],"wall":{"x":2635,"end":2670,"top":445,"bottom":565},"orb":{"x":1840,"y":606},"mail":[[155,455],[475,391],[742,316],[987,386],[1260,455],[1532,531],[1785,606],[2055,681],[2345,606],[2602,531],[2865,456],[3130,381],[3500,455]],"enemies":[["skull",475,370,45],["bat",987,365,45],["skull",1532,510,45],["skull",2345,585,45],["skull",2865,435,45]]},{"name":"The Cathedral of Whispers","end":3890,"mailbox":3800,"checkpoint":{"x":1890,"y":412},"patrolSpeed":2.5700000000000003,"pursuit":70,"platforms":[[0,300,489,"street"],[365,545,412,"roof"],[615,785,335,"roof"],[860,1025,258,"roof"],[1095,1265,185,"roof"],[1350,1530,258,"roof"],[1605,1775,335,"roof"],[1855,2055,412,"roof"],[2130,2320,489,"street"],[2400,2580,565,"cellar"],[2650,2850,640,"cellar"],[2930,3120,565,"cellar"],[3195,3395,489,"street"],[3480,3890,489,"street"]],"wall":{"x":2525,"end":2560,"top":445,"bottom":565},"orb":{"x":1900,"y":378},"mail":[[150,455],[455,378],[700,301],[942,224],[1180,151],[1440,224],[1690,301],[1955,378],[2225,455],[2490,531],[2750,606],[3025,531],[3295,455],[3685,455]],"enemies":[["skull",455,357,45],["bat",942,203,45],["skull",1440,203,45],["skull",2225,434,45],["skull",2750,585,45]]},{"name":"The Gates of Eternity","end":4450,"mailbox":4360,"checkpoint":{"x":1950,"y":565},"patrolSpeed":2.6900000000000004,"pursuit":75,"platforms":[[0,300,489,"street"],[375,555,414,"roof"],[635,805,338,"roof"],[885,1065,414,"roof"],[1140,1320,489,"street"],[1405,1575,565,"cellar"],[1655,1835,640,"cellar"],[1915,2085,565,"cellar"],[2165,2345,489,"street"],[2430,2610,415,"roof"],[2685,2865,338,"roof"],[2945,3135,415,"roof"],[3220,3420,489,"street"],[3510,3710,489,"street"],[3800,4450,489,"street"]],"wall":{"x":2555,"end":2590,"top":295,"bottom":415},"orb":{"x":3555,"y":455},"mail":[[150,455],[465,380],[720,304],[975,380],[1230,455],[1490,531],[1745,606],[2000,531],[2255,455],[2520,381],[2775,304],[3040,381],[3320,455],[3610,455],[4125,455]],"enemies":[["skull",465,359,45],["bat",975,359,45],["skull",1490,510,45],["skull",2255,434,45],["skull",2775,283,45]]},{"name":"The Midnight Railway","end":3650,"mailbox":3540,"checkpoint":{"x":1770,"y":489},"patrolSpeed":2.7,"pursuit":76,"platforms":[[0,340,489,"street"],[420,650,420,"carriage"],[735,960,350,"carriage"],[1040,1280,420,"carriage"],[1360,1900,489,"street"],[1980,2200,420,"carriage"],[2280,2500,350,"carriage"],[2580,2800,420,"carriage"],[2880,3650,489,"street"]],"wall":{"x":3040,"end":3075,"top":335,"bottom":489},"orb":{"x":1810,"y":455},"mail":[[230,455],[520,386],[850,316],[1160,386],[1450,455],[1730,455],[2080,386],[2390,316],[2690,386],[2970,455],[3310,455],[3440,455]],"enemies":[["bat",540,365,30],["skull",850,295,48],["wisp",1160,365,30],["skull",1670,435,55],["bat",2390,295,45],["skull",3340,435,55]]},{"name":"The Shattered Realm","end":4505,"mailbox":4420,"checkpoint":{"x":2125,"y":410},"patrolSpeed":2.8,"pursuit":80,"platforms":[[0,300,489,"street"],[380,580,418,"roof"],[665,880,345,"roof"],[970,1155,412,"roof"],[1235,1435,485,"roof"],[1520,1735,555,"roof"],[1825,2010,485,"roof"],[2090,2290,410,"roof"],[2375,2590,338,"roof"],[2680,2865,410,"roof"],[2945,3145,485,"roof"],[3230,3445,555,"roof"],[3535,3720,483,"roof"],[3800,4000,410,"roof"],[4085,4505,489,"street"]],"wall":{"x":3065,"end":3100,"top":335,"bottom":485},"orb":{"x":2255,"y":376},"mail":[[150,455],[480,384],[772,311],[1062,378],[1335,451],[1627,521],[1917,451],[2190,376],[2482,304],[2772,376],[3045,451],[3337,521],[3627,449],[3900,376],[4295,455]],"enemies":[["skull",515,363,45],["skull",1097,357,45],["skull",1662,500,45],["bat",2517,283,45],["skull",3372,500,45],["skull",3935,355,45]]}].map(level => ({
  ...level,
  required: level.mail.length,
  platforms: level.platforms.map(([x,end,y,type]) => ({x,end,y,type})),
  mail: level.mail.map(([x,y]) => ({x,y})),
}));
levels.push({name:'The Last Letter',required:1,end:576,mailbox:520,checkpoint:{x:75,y:645},platforms:[{x:0,end:576,y:645,type:'street'}],mail:[{x:288,y:580}],enemies:[],wall:{x:1000,end:1001,top:0,bottom:0},orb:null,patrolSpeed:0,pursuit:0});
// Chapter I: introduce a forgiving moving bridge only on Hollow Crossing.
levels[1].enemies.push(['bat',790,276,42]);
levels[1].enemies[0]=['wisp',620,355,24];
levels[2].platforms[6].end=1740;
levels[2].platforms[7].x=1925;
levels[2].platforms[7].end=2045;
levels[2].mail[2].x=2020;
const bridgeSpec={x:1829,end:1891,y:444,type:'roof',moving:true};
// Chapter II: progressively wider crossings and bounded spectral pursuers.
levels[3].platforms[2].end=950;
levels[3].platforms[3].x=1125;
levels[4].enemies[3]=['skull',1930,288,72];
levels[5].platforms[3].end=1120;
levels[5].platforms[4].x=1280;
levels[5].enemies[2]=['skull',1048,211,68];
levels[5].enemies[4]=['skull',2036,700,78];
const chapterBridges={2:bridgeSpec,3:{x:1005,end:1075,y:378,type:'roof',moving:true,amplitude:24},5:{x:1165,end:1230,y:289,type:'roof',moving:true,amplitude:24}};
// Chapter III: local, telegraphed environmental challenges.
levels[6].enemies[2]=['skull',900,292,48];
levels[7].enemies[3]=['skull',1600,294,55];
const chapterHazards={6:[{kind:'rise',x:1450,y:752}],7:[{kind:'fall',x:1430,y:340},{kind:'fall',x:2460,y:415}],8:[{kind:'swoop',x:1400,y:335},{kind:'swoop',x:3010,y:516}],9:[{kind:'gargoyle',x:910,y:340}],10:[{kind:'swoop',x:1850,y:415}],11:[{kind:'gargoyle',x:850,y:338},{kind:'gargoyle',x:3740,y:595}]};
chapterHazards[12]=[{kind:"rise",x:1785,y:640},...[[475,425],[1260,489],[2055,715],[2602,565],[3130,415]].map(([x,y])=>({kind:"fall",x,y,sky:true}))];
chapterHazards[13]=[{kind:"gargoyle",x:1690,y:335},...[[495,412],[990,258],[1480,258],[2265,489],[2800,640],[3345,489]].map(([x,y])=>({kind:"lightning",x,y}))];
chapterHazards[14]=[{kind:"gargoyle",x:1745,y:640}];
chapterHazards[16]=[{"kind": "lightning", "x": 1400, "y": 485}, {"kind": "lightning", "x": 2837, "y": 410}, {"kind": "lightning", "x": 3692, "y": 483}];

function ensureMailboxGuardians(){
  levels.forEach((route,index)=>{
    if(index>=17) return; // final boss has its own encounter
    const guardX=Math.max(110, route.mailbox-145);
    let found=false;
    route.enemies=route.enemies.map(enemy=>{
      if(enemy[0]==='hound' && enemy[1] >= route.mailbox-260){
        found=true;
        return ['hound', guardX, 462, Math.max(78, enemy[3] || 84)];
      }
      return enemy;
    });
    if(!found) route.enemies.push(['hound', guardX, 462, 84]);
  });
}
ensureMailboxGuardians();
let hazards=[], fragile=null;
let guardian=null;
function updateGuardian(dt){
 if(!guardian||guardian.hp<=0)return;const g=guardian;
 if(g.state==='idle'&&Math.abs(player.x-g.x)>420)return;
 g.clock+=dt;g.t-=dt;
 if(g.t<=0){const next={idle:'flight',flight:'warning',warning:'attack',attack:'open',open:'flight'};g.state=next[g.state];g.duration={flight:1.8,warning:.8,attack:1.05,open:2.7}[g.state]*(g.hp===1&&['flight','attack'].includes(g.state)?.8:1);g.t=g.duration;g.fromX=g.position;g.fromY=g.y;g.target=Math.max(3855,Math.min(level.end-65,player.x));if(g.state==='attack'){const count=4-g.hp;for(let i=0;i<count;i++){const angle=Math.atan2(player.y-28-g.y,player.x-g.position)+(i-(count-1)/2)*.24;g.shots.push({x:g.position,y:g.y,vx:Math.cos(angle)*170,vy:Math.sin(angle)*170,life:3});}}}
 const f=Math.max(0,Math.min(1,1-g.t/g.duration));
 if(g.state==='flight'){g.position=g.x+Math.sin(g.clock*2.6)*125;g.y=310+Math.sin(g.clock*4)*28;}
 else if(g.state==='warning'){g.position=g.fromX;g.y=g.fromY;}
 else if(g.state==='attack'){g.position=g.fromX+(g.target-g.fromX)*f;g.y=g.fromY+(443-g.fromY)*Math.sin(f*Math.PI/2);}
 else if(g.state==='open'){g.position=g.fromX;g.y=443;}
 if(g.state==='attack'&&phase<=0&&Math.abs(player.x-g.position)<45&&Math.abs(player.y-30-g.y)<50)damage(false,g.position);
 for(const q of g.shots){q.x+=q.vx*dt;q.y+=q.vy*dt;q.life-=dt;if(phase<=0&&Math.abs(player.x-q.x)<23&&Math.abs(player.y-26-q.y)<28){q.life=0;damage(false,q.x);if(mode!=='running')break;}}g.shots=g.shots.filter(q=>q.life>0);
}
function hitGuardian(){if(!guardian||guardian.state!=='open'||guardian.hp<=0)return false;guardian.hp--;guardian.state='flight';guardian.duration=guardian.t=1.5;music.defeat();if(!guardian.hp){guardian.shots=[];score+=500;message('Guardian defeated');}else message('Guardian · '+guardian.hp+' hits left');return true;}

// Late chapter mechanisms remain optional alternate crossings, never removing mandatory letter platforms.
const lateSpecs={10:[{x:2278,end:2318,y:610,type:'roof',moving:true,axis:'y',amplitude:95},{x:1335,end:1370,y:378,type:'roof',vanishing:true}],11:[{x:2917,end:2968,y:620,type:'roof',moving:true,axis:'y',amplitude:100},{x:1333,end:1372,y:302,type:'roof',vanishing:true},{x:3868,end:3907,y:550,type:'roof',vanishing:true}]};
lateSpecs[13]=[{x:1285,end:1329,y:221,type:"roof",moving:true,axis:"y",amplitude:65}];
lateSpecs[14]=[{x:1340,end:1384,y:527,type:"roof",moving:true,axis:"y",amplitude:65}];
lateSpecs[15]=[{x:660,end:715,y:389,type:'carriage',moving:true,axis:'x',amplitude:18},{x:2210,end:2265,y:389,type:'carriage',moving:true,axis:'x',amplitude:18}];
lateSpecs[16]=[{"x": 895, "end": 945, "y": 310, "type": "roof", "moving": true, "axis": "y", "amplitude": 28}, {"x": 2305, "end": 2355, "y": 375, "type": "roof", "moving": true, "axis": "y", "amplitude": 28}, {"x": 3460, "end": 3510, "y": 520, "type": "roof", "moving": true, "axis": "y", "amplitude": 28}, {"x": 1447, "end": 1500, "y": 460, "type": "roof", "vanishing": true}, {"x": 2877, "end": 2930, "y": 385, "type": "roof", "vanishing": true}];
let railwayTrains=[];
function resetRailway(index){railwayTrains=index===15?[{x:1650,y:489,state:'idle',t:0},{x:3200,y:489,state:'idle',t:0}]:[];}
function tickRailway(dt){for(const h of railwayTrains){if(h.state==='idle'){if(Math.abs(player.x-h.x)<220){h.state='warning';h.t=1.5;music.raceBeep();hintOnce('railway','Red signal: jump or Slip past the ghost train!');}}else{h.t-=dt;if(h.t<=0){if(h.state==='warning'){h.state='attack';h.t=1.15;}else if(h.state==='attack'){h.state='cool';h.t=3;}else h.state='idle';}}if(h.state==='attack'){const x=h.x+240-480*(1-h.t/1.15);if(phase<=0&&Math.abs(player.x-x)<53&&player.y>h.y-54&&player.y-49<h.y)damage(false,x);if(mode!=='running')return;}}}
function drawRailCar(x,y,w,engine=false){ctx.save();const g=ctx.createLinearGradient(0,y,0,y+61);g.addColorStop(0,'#8c7893');g.addColorStop(.13,'#352b47');g.addColorStop(.45,'#213a42');g.addColorStop(.9,'#12151e');ctx.fillStyle='#19141e';ctx.fillRect(x,y,w,6);ctx.fillStyle=g;ctx.fillRect(x+3,y+6,w-6,48);ctx.strokeStyle='#b9a17c';ctx.lineWidth=2;ctx.strokeRect(x+3,y+6,w-6,48);ctx.fillStyle='#d1b38a';ctx.fillRect(x,y,w,3);for(let j=x+12;j<x+w-18;j+=27){ctx.fillStyle='#0b1829';ctx.fillRect(j,y+13,18,22);ctx.fillStyle='#dfad66';ctx.globalAlpha=.8;ctx.fillRect(j+3,y+16,12,16);ctx.globalAlpha=1;ctx.fillStyle='#433449';ctx.fillRect(j+8,y+15,2,18);}for(const a of [x+15,x+w-15]){ctx.fillStyle='#15111c';ctx.beginPath();ctx.arc(a,y+55,9,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#867686';ctx.stroke();}if(engine){ctx.fillStyle='#fddc8b';ctx.shadowColor='#ffc35f';ctx.shadowBlur=16;ctx.beginPath();ctx.arc(x+5,y+25,6,0,Math.PI*2);ctx.fill();}ctx.restore();}
function drawRailwayTrains(){for(const h of railwayTrains){ctx.save();ctx.fillStyle='#322b40';ctx.fillRect(h.x-6,h.y-96,7,96);ctx.fillStyle=h.state==='warning'?'#ff4149':'#8bbdb0';ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=h.state==='warning'?18:4;ctx.beginPath();ctx.arc(h.x-2,h.y-99,9,0,Math.PI*2);ctx.fill();ctx.restore();if(h.state==='attack'){const x=h.x+240-480*(1-h.t/1.15);ctx.save();ctx.globalAlpha=.9;drawRailCar(x-60,h.y-54,120,true);ctx.restore();}}}
let latePlatforms=[],lateClock=0;
function updateLatePlatforms(dt){lateClock+=dt;for(const p of latePlatforms){const old=p.y;if(p.axis==='x'){const prev=p.x,w=p.end-p.x;p.x=p.baseX+p.amplitude*Math.sin(lateClock*1.25);p.end=p.x+w;if(player.grounded&&Math.abs(player.y-p.y)<.01&&player.x+11>prev&&player.x-11<prev+w)player.x+=p.x-prev;}if(p.axis==='y'){p.y=p.baseY+p.amplitude*Math.sin(lateClock*1.2);if(player.grounded&&Math.abs(player.y-old)<.01&&player.x+11>p.x&&player.x-11<p.end)player.y=p.y;}if(p.vanishing){const was=p.active;p.active=(lateClock%4)<2.9;if(was&&!p.active&&player.grounded&&Math.abs(player.y-p.y)<.01&&player.x+11>p.x&&player.x-11<p.end)player.grounded=false;}}}

function updateChapterHazards(dt){
 if(fragile){if(fragile.down>0){fragile.down=Math.max(0,fragile.down-dt);if(!fragile.down)fragile.load=0;}else if(player.grounded&&Math.abs(player.y-fragile.y)<1&&player.x>fragile.x-11&&player.x<fragile.end+11){fragile.load+=dt;if(fragile.load>=(fragile.falling?.35:.85)){fragile.down=2.1;player.grounded=false;}}else fragile.load=0;}
 for(const h of hazards){
  if(h.state==='idle'){if(Math.abs(player.x-h.x)<115&&Math.abs(player.y-h.y)<105){h.state='warning';h.t=.85;}}else{h.t-=dt;if(h.t<=0){if(h.state==='warning'){h.state='attack';h.t=.65;}else if(h.state==='attack'){h.state='cool';h.t=2.2;}else h.state='idle';}}
  if(h.state==='attack'&&phase<=0){const a=hazardPosition(h);if(h.kind==='lightning'?Math.abs(player.x-h.x)<23&&player.y>90&&player.y-49<h.y+8:Math.abs(player.x-a.x)<24&&player.y>a.y-18&&player.y-49<a.y+16)damage(false,a.x);if(mode!=='running')return;}
 }
}
function hazardPosition(h){const f=Math.max(0,Math.min(1,1-h.t/.65));return {x:(h.kind==='swoop'||h.kind==='gargoyle')?h.x-100+200*f:h.x,y:(h.kind==='fall'||h.kind==='chandelier'||h.kind==='masonry')?h.y-(h.sky?(h.y+30)*(1-f*f):h.kind==='masonry'?260*(1-f*f):150*(1-f)):(h.kind==='swoop'||h.kind==='gargoyle')?h.y-105+78*Math.sin(f*Math.PI):h.y-16};}
let bridge=null, bridgeClock=0;
function routePlatforms(){const base=bridge?[...level.platforms,bridge]:level.platforms;const all=fragile&&fragile.down<=0?[...base,fragile]:base;return [...all,...latePlatforms.filter(p=>p.active)];}
function updateBridge(dt){
  if(!bridge)return;
  bridgeClock+=dt;
  const spec=chapterBridges[levelIndex], width=spec.end-spec.x;
  const old=bridge.x, x=spec.x+(spec.amplitude??25)*Math.sin(bridgeClock*1.35);
  bridge.x=x;bridge.end=x+width;
  if(player.grounded&&player.y===bridge.y&&player.x+11>old&&player.x-11<old+width){player.x+=x-old;}
}
let runOrb = null;
let runHeart = null, heartTaken = false;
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

// Spectral wake: bounded motion history, no changes to collisions or physics.
let spectralTrail=[], spectralLast=null, spectralClock=0;
function resetSpectralTrail(){spectralTrail=[];spectralLast=null;spectralClock=0;}
function updateSpectralTrail(x,y,dt,scale){
 for(const p of spectralTrail)p.age+=dt;
 spectralTrail=spectralTrail.filter(p=>p.age<.40);
 if(!spectralLast){spectralLast={x,y};return;}
 const dx=x-spectralLast.x,dy=y-spectralLast.y,d=Math.hypot(dx,dy);
 if(d>100*scale){resetSpectralTrail();spectralLast={x,y};return;}
 spectralClock+=dt;
 if(d>1.2*scale&&spectralClock>=.018){
  spectralTrail.push({x,y,age:0,dx:dx/d,dy:dy/d,seed:spectralTrail.length+Math.sin(x+y)});
  if(spectralTrail.length>24)spectralTrail.shift();
  spectralLast={x,y};spectralClock=0;
 }
}
function drawSpectralTrail(scale){
 if(!spectralTrail.length)return;
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 for(let i=0;i<spectralTrail.length;i++){
  const p=spectralTrail[i], f=Math.max(0,1-p.age/.40), nx=-p.dy,ny=p.dx;
  const x=p.x-p.dx*(20+18*(1-f))*scale,y=p.y-p.dy*(20+18*(1-f))*scale;
  const wave=Math.sin(p.age*19+p.seed*.6)*8*scale;
  for(let j=0;j<2;j++){
   const sign=j?1:-1,offset=sign*(4+wave), color=j?'111,202,255':'170,111,255';
   ctx.strokeStyle='rgba('+color+','+(.26*f)+')';ctx.lineWidth=(2+5*f)*scale;
   ctx.beginPath();ctx.moveTo(x+nx*offset,y+ny*offset);ctx.quadraticCurveTo(x-p.dx*12*scale+nx*(offset+sign*7*scale),y-p.dy*12*scale+ny*(offset+sign*7*scale),x-p.dx*24*scale+nx*offset,y-p.dy*24*scale+ny*offset);ctx.stroke();
  }
  ctx.fillStyle='rgba(211,200,255,'+(.65*f)+')';ctx.beginPath();ctx.arc(x+nx*wave,y+ny*wave,(.7+1.8*f)*scale,0,Math.PI*2);ctx.fill();
 }
 ctx.restore();
}

function spawn(atCellar) {
  resetSpectralTrail();
  bolts = [];
  player = { ...(atCellar ? level.checkpoint : { x: 75, y: 489 }), vx: 0, vy: 0, grounded: true, facing: 1 };
  camera = Math.max(0, player.x - 200);
  setPhase(0);
  cooldown = jumpBuffer = coyote = hitStun = 0;
}

// Choose a stable walking surface early enough to use the five shots.
function chooseRunOrb(route,index) {
  const candidates=[];
  for(const p of route.platforms){
    if(p.moving||p.vanishing)continue;
    if(index===0&&p.y!==489)continue;
    const lo=Math.max(p.x+30,route.end*.20),hi=Math.min(p.end-30,route.end*(index===0?.28:.65));
    for(let x=Math.ceil(lo/20)*20;x<=hi;x+=20){
      const y=p.y-32;
      if(route.wall&&x>route.wall.x-38&&x<route.wall.end+38&&y>route.wall.top-38&&y<route.wall.bottom+38)continue;
      if(route.platforms.some(q=>q!==p&&x>q.x-18&&x<q.end+18&&q.y<p.y&&q.y>p.y-65))continue;
      if(route.mail.some(m=>Math.hypot(m.x-x,m.y-y)<35))continue;
      if((chapterHazards[index]||[]).some(h=>Math.abs(h.x-x)<135&& (h.kind==='lightning'||Math.abs(h.y-p.y)<140)))continue;
      if(index===15&&[1650,3200].some(t=>Math.abs(t-x)<240))continue;
      if(index!==14&&!route.enemies.some(e=>e[1]>x+90))continue;
      candidates.push({x,y});
    }
  }
  if(!candidates.length)throw Error('No safe shooting orb position for '+route.name);
  return candidates[Math.floor(Math.random()*candidates.length)];
}

// One small recovery pickup on regular routes 12–17. Keep existing RNG untouched.
function chooseRunHeart(route,index,orb) {
  if(index<11||index>=17)return null;
  const candidates=[];
  for(const p of route.platforms){
    if(p.moving||p.vanishing)continue;
    const lo=Math.max(p.x+30,route.end*.30),hi=Math.min(p.end-30,route.end*.78);
    for(let x=Math.ceil(lo/10)*10;x<=hi;x+=10){
      const y=p.y-32;
      if(route.wall&&x>route.wall.x-45&&x<route.wall.end+45&&y>route.wall.top-40&&y<route.wall.bottom+40)continue;
      if(route.platforms.some(q=>q!==p&&x>q.x-18&&x<q.end+18&&q.y<p.y&&q.y>p.y-65))continue;
      if(route.mail.some(m=>Math.hypot(m.x-x,m.y-y)<45))continue;
      if(orb&&Math.hypot(orb.x-x,orb.y-y)<65)continue;
      if((chapterHazards[index]||[]).some(h=>Math.abs(h.x-x)<85&&(h.kind==='lightning'||Math.abs(h.y-p.y)<140)))continue;
      if(index===15&&[1650,3200].some(t=>Math.abs(t-x)<240))continue;
      if(route.enemies.some(e=>Math.abs(e[2]-y)<65&&Math.abs(e[1]-x)<e[3]+55))continue;
      candidates.push({x,y});
    }
  }
  candidates.sort((a,b)=>Math.abs(a.x-route.end*.60)-Math.abs(b.x-route.end*.60));
  return candidates[0]||null;
}

function startRun(index = 0, carriedScore = 0) {
  activeStage=String(index);replayEntry=carriedScore;
  if(index===17){startMailBoss(carriedScore);return;}
  panel.classList.remove("race-title","race-finish","race-win","race-lose","campaign-victory");canvas.closest("main").classList.remove("race-mode");
  if(mode==='race'||mode==='raceDone')resetRaceControls();
  mazeControls(false);
  levelIndex = index;
  level = levels[index];
  runOrb = chooseRunOrb(level,index);
  runHeart = chooseRunHeart(level,index,runOrb);
  heartTaken = false;
  resetRailway(index);
  guardian=index===14?{x:level.end-330,position:level.end-330,y:310,hp:3,state:"idle",t:.2,duration:.2,clock:0,shots:[]}:null;
  hazards=(chapterHazards[index]||[]).map(h=>({...h,state:'idle',t:0}));fragile=index===12?{x:levels[12].platforms[4].end+10,end:levels[12].platforms[5].x-10,y:525,type:"roof",load:0,down:0,falling:true}:index===6?{x:1030,end:1060,y:380,type:'roof',load:0,down:0}:null;
  lateClock=0;latePlatforms=(lateSpecs[index]||[]).map(p=>({...p,baseY:p.y,baseX:p.x,active:true}));
  bridgeClock=0; bridge=chapterBridges[index]?{...chapterBridges[index]}:null;
  score = entryScore = carriedScore;
  health = 3;
  orbTaken = false;
  shotDelay = 0;
  setAmmo(0);
  invulnerable = 0;
  enemies = level.enemies.map(([type, home, height, range], i) => {
    // Preserve the first rooftop bounce. Other slots vary inside their safe spans.
    const rooftopHelper = index === 0 && i === 0;
    const offset = rooftopHelper || (type==='hound' && home>=level.mailbox-260) ? 0 : Math.round((Math.random() * 2 - 1) * 36);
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
  musicButton.hidden=false;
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
 if(mode==='pang'){if(pang.ready<=0&&!pang.chain){pang.chain={x:pang.x+7*pang.facing,y:pangFloor,base:pangFloor,age:0};music.shot();}return;}
  if(mode==='invasion'){if(invasion.ready<=0&&invasion.fire<=0){invasion.fire=.27;invasion.shots.push({x:invasion.x,y:invasion.y-53});music.shot();}return;}
  if(mode==='running'&&levelIndex===17){fireMailBoss();return;}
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
    if(guardian&&guardian.hp>0&&guardian.position>=min-35&&guardian.position<=max+35&&Math.abs(bolt.y-guardian.y)<45){hitGuardian();return false;}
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
    enemy.timer = ([.55, .43, .32, .30, .27, .24, .24, .23, .22, .21, .20, .19][levelIndex] ?? .19);
  } else if (enemy.state === 'warning' && enemy.timer <= 0) {
    enemy.state = 'charging';
    enemy.timer = .65;
  } else if (enemy.state === 'charging') {
    const next = enemy.position + enemy.facing * ([185, 235, 285, 305, 325, 345, 350, 355, 360, 365, 370, 375][levelIndex] ?? 375) * dt;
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
  if (enemy.type === 'hound'||enemy.type === 'skull') return enemy.position;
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
  if(levelIndex===17){tickMailBoss(dt);return;}
  const p = player;
  const { wall, mail } = level;
  updateBridge(dt);tickRailway(dt);if(mode!=='running')return;
  updateLatePlatforms(dt);updateChapterHazards(dt);if(mode!=='running')return;updateGuardian(dt);if(mode!=='running')return;
  const platforms=routePlatforms();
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
    } else if(enemy.type==='skull'){
      const near=Math.abs(player.x-enemy.x)<210&&Math.abs(player.y-32-enemy.y)<115;
      const target=near?Math.max(enemy.x-enemy.range,Math.min(enemy.x+enemy.range,player.x)):enemy.x+Math.sin(time*1.1+enemy.i)*enemy.range*.65;
      const speed=levelIndex===5?92:72;
      enemy.position+=Math.max(-speed*dt,Math.min(speed*dt,target-enemy.position));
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
  if(bridge&&p.x>chapterBridges[levelIndex].x-300&&p.x<chapterBridges[levelIndex].x-70)hintOnce('movingBridge','Ride the moving platform.');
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
  if(p.vy>=0&&guardian&&guardian.hp>0&&Math.abs(p.x-guardian.position)<38&&oldY<=guardian.y-28&&p.y>=guardian.y-28&&hitGuardian()){p.y=guardian.y-28;p.vy=-642;}
  if (p.vy >= 0) {
    const stomped = enemies.find(enemy => !enemy.defeated && Math.abs(p.x - enemyX(enemy)) < 29 &&
      oldY <= enemy.y && p.y >= enemy.y);
    if (stomped) {
      p.y = stomped.y;
      p.vy = -642;
      defeatEnemy(stomped, stomped.type === 'bat' ? 'Bat bounce' : stomped.type === 'hound' ? 'Hound stomp' : stomped.type==='skull'?'Skull stomp':'Wisp stomp');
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
  if (runOrb && !orbTaken && Math.abs(p.x - runOrb.x) < 30 && Math.abs(p.y - 32 - runOrb.y) < 35) {
    orbTaken = true;
    music.orb();
    setAmmo(5);
    message('Spirit Orb · 5 shots');
  }
  if (runHeart && !heartTaken && health < 3 && Math.abs(p.x-runHeart.x)<27 && Math.abs(p.y-32-runHeart.y)<33) {
    heartTaken = true;
    health = Math.min(3, health+1);
    music.pickup();
    message('Spirit Heart · +1 heart');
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
    if(guardian&&guardian.hp>0){message("Defeat the guardian first");return;}
    const missing = (level.required ?? 0) - collected.size;
    if (missing > 0) {
      checkpoint = false;
      spawn(false);
      message('Return trip · Find ' + missing + (missing === 1 ? ' more letter' : ' more letters'));
      return;
    }
    score += 500;
    recordStage(String(levelIndex));
    if(playMode==='replay'){showResult('Mail delivered!',level.name+' · Score '+score.toLocaleString(),'BACK TO SELECTION',returnToReplayPicker);music.delivery();return;}
    if(playMode==='campaign'&&![2,5,8,11,14].includes(levelIndex)){showResult('Mail delivered!',level.name+' · +500 delivery points · Score '+score.toLocaleString(),'NEXT LEVEL',resumeCampaign);music.delivery();return;}
    const lastLevel = levelIndex === levels.length - 1;
    if(levelIndex === 2){
      testing = false; // Route 3 always leads into the special stage, even from testing.
      startMaze(score);
      return;
    }
    if(levelIndex===14){testing=false;startRacePortal(score);return;}
    if(levelIndex===11){testing=false;startPang(score);return;}
    if(levelIndex === 8){testing=false;startInvasion(score);return;}
    if(levelIndex === 5){ testing=false; startWall(score); return; }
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
  if(enemy.type==='skull'){
    ctx.save();ctx.translate(x,enemy.y+9+Math.sin(time*4+enemy.i)*2.5);
    ctx.shadowColor='#79b8ec';ctx.shadowBlur=7;
    ctx.drawImage(skullArt,-25,-26,50,50);ctx.restore();return;
  }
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
 't.#.........#.t',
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
const mazeTunnelRow=9, mazeWidth=15;
function mazeNeighbor(x,y,dx,dy){
 const u=x+dx,v=y+dy;
 return [y===mazeTunnelRow&&v===y?(u+mazeWidth)%mazeWidth:u,v];
}
const mazeCanMove=(x,y,dx,dy)=>mazeOpen(...mazeNeighbor(x,y,dx,dy));
const mazeCell=38, mazeLeft=3, mazeTop=132;
let maze=null, mazeEntry=0, mazeSwipe=null;
const mazeStart=[7,14], mazeExit=[7,1];
let portalTime=0;
const mazeHomes=[[5,5],[11,11],[7,7]];
function mazeActor(x,y,type){return {x,y,nx:x,ny:y,progress:0,dir:null,type,wait:0};}
function mazeResetActors(){
 resetSpectralTrail();
 maze.p=mazeActor(...mazeStart,'courier');
 maze.enemies=mazeHomes.map((home,i)=>mazeActor(...home,['bat','hound','wisp'][i]));
 maze.desired=null; maze.moving=false; maze.invuln=2; maze.ready=1.2;
}
function mazeControls(on){
 canvas.closest('main').classList.remove('invasion-mode');
 canvas.closest('main').classList.toggle('maze-mode',on);
 if(!on) mazeIntroControls(false);
 joystick.setAttribute('aria-label',on?'Lantern joystick. Move in four directions.':'Analog joystick. Drag left or right to move.');
}
function mazeIntroControls(hidden){
 musicButton.hidden=hidden;
 document.querySelector('#route-menu').hidden=hidden;
 canvas.closest('main').classList.toggle('portal-intro',hidden);
}
function startMaze(carriedScore=0){activeStage="maze";replayEntry=carriedScore;
 mazeEntry=carriedScore; score=carriedScore; health=3;
 const letters=new Set(), dots=new Set();
 mazeRows.forEach((row,y)=>[...row].forEach((c,x)=>{
  if(c==='o')letters.add(mazeKey(x,y));
  if(c==='.' && ![mazeStart,mazeExit,...mazeHomes].some(([a,b])=>a===x&&b===y))dots.add(mazeKey(x,y));
 }));
 maze={letters,dots,total:letters.size,power:0,letter:false,elapsed:0,notice:'',noticeTime:0};
 mazeResetActors(); clearInput(); mazeSwipe=null; setPhase(0); setAmmo(0);
 portalTime=0; mode='mazeIntro'; mazeControls(true); panel.hidden=true; objective.hidden=true;
 mazeIntroControls(true);
 document.querySelector('#dispatch').hidden=true;
 thumbZone.hidden=true; gamepad.hidden=true;
 music.stop(); music.portal(); status.value='Special level: The Phantom Maze. Collect every letter to make enemies vulnerable for 8 seconds, then return to the mailbox.';
}
function mazeDirection(dx,dy){if(mode==='maze'&&Math.max(Math.abs(dx),Math.abs(dy))>.14)maze.desired=Math.abs(dx)>=Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)];}
function mazeDistances(x,y){
 const dist=new Map([[mazeKey(x,y),0]]), queue=[[x,y]];
 for(let i=0;i<queue.length;i++){
  const [a,b]=queue[i], d=dist.get(mazeKey(a,b));
  for(const [dx,dy] of mazeDirs){const [u,v]=mazeNeighbor(a,b,dx,dy),k=mazeKey(u,v);if(mazeOpen(u,v)&&!dist.has(k)){dist.set(k,d+1);queue.push([u,v]);}}
 }return dist;
}
function mazeEnemyDir(e,i){
 const choices=mazeDirs.filter(([dx,dy])=>mazeCanMove(e.x,e.y,dx,dy));
 if(!choices.length)return null;
 const nonReverse=choices.filter(([dx,dy])=>!e.dir||dx!==-e.dir[0]||dy!==-e.dir[1]);
 const options=nonReverse.length?nonReverse:choices;
 const dist=mazeDistances(maze.p.nx,maze.p.ny);
 const value=([dx,dy])=>dist.get(mazeKey(...mazeNeighbor(e.x,e.y,dx,dy)))??999;
 // Distinct chase styles: hound pursues, bat sometimes wanders, wisp alternates.
 if(!maze.power && ((i===0&&Math.random()<.25)||(i===2&&Math.floor(maze.elapsed/5)%2===1)))return options[Math.floor(Math.random()*options.length)];
 return options.sort((a,b)=>maze.power?value(b)-value(a):value(a)-value(b))[0];
}
function mazeMove(a,dt,speed,choose,onArrival){
 let budget=dt*speed; let moved=false;
 while(budget>0){
  if(a.x===a.nx&&a.y===a.ny){
   const d=choose(); if(!d||!mazeCanMove(a.x,a.y,...d))return moved;
   a.dir=d; [a.nx,a.ny]=mazeNeighbor(a.x,a.y,...d);a.progress=0;
  }
  const step=Math.min(budget,1-a.progress);a.progress+=step;budget-=step; moved=moved||step>0;
  if(a.progress>=1-1e-8){a.x=a.nx;a.y=a.ny;a.progress=0;if(onArrival&&onArrival()===false)return moved;}
 }
 return moved;
}
function mazePos(a){
 let x=a.x+(a.dir?.[0]||0)*a.progress;
 if(x<-.5)x+=mazeWidth;else if(x>=mazeWidth-.5)x-=mazeWidth;
 return [x,a.y+(a.ny-a.y)*a.progress];
}
function mazeNotice(text){maze.notice=text;maze.noticeTime=2;status.value=text;}
function mazeFinish(won){
 if(won){
  recordStage('maze');if(playMode==='replay'){mazeControls(false);showResult('Special delivery complete!','Score '+score.toLocaleString(),'BACK TO SELECTION',returnToReplayPicker);music.delivery();return;}
  mode='mazeReturn'; portalTime=0; music.stop(); music.portal(); clearInput(); mazeSwipe=null;
  panel.hidden=true; objective.hidden=true; gamepad.hidden=true; thumbZone.hidden=true;
  mazeIntroControls(true); status.value='Special delivery complete. Returning to Level 4.';
  return;
 }
 mode='mazeDone';music.stop();clearInput();mazeControls(false);gamepad.hidden=true;
 heading.textContent=won?'Special delivery complete!':'Out of hearts';
 instructions.textContent=won?'All letters delivered safely. Score: '+score.toLocaleString():'Retry The Phantom Maze with three hearts.';
 start.textContent=won?(testing?'Back to dispatch':'Next level'):'Retry special stage';
 start.onclick=won?(testing?openDispatch:()=>startRun(3,score)):()=>startMaze(mazeEntry);
 panel.hidden=false;status.value=heading.textContent;
 if(won)music.delivery();
}
function mazeCollect(){
 const k=mazeKey(maze.p.x,maze.p.y);
 if(maze.dots.delete(k))score+=10;
 if(maze.letters.delete(k)){score+=100;maze.power=8;music.orb();mazeNotice(maze.letters.size?'Mail found · Enemies vulnerable!':'All mail found! Return to the mailbox.');}
 if(!maze.letters.size&&k===mazeKey(...mazeExit)){maze.letter=true;score+=500;mazeFinish(true);return false;}
}
function tickMaze(dt){
 maze.elapsed+=dt;maze.power=Math.max(0,maze.power-dt);maze.invuln=Math.max(0,maze.invuln-dt);maze.noticeTime-=dt;
 if(maze.ready>0){maze.moving=false;maze.ready-=dt;return;}
 const p=maze.p;
 maze.moving=mazeMove(p,dt,4.3,()=>[maze.desired,p.dir].find(d=>d&&mazeCanMove(p.x,p.y,...d)),mazeCollect);
 if(mode!=='maze')return;
 maze.enemies.forEach((e,i)=>{if(e.wait>0){e.wait-=dt;return;}mazeMove(e,dt,maze.power?2.0:[2.65,3.05,2.8][i],()=>mazeEnemyDir(e,i));});
 const [px,py]=mazePos(p);
 for(let i=0;i<maze.enemies.length;i++){
  const e=maze.enemies[i];if(e.wait>0)continue;const [x,y]=mazePos(e);
  const dx=Math.abs(px-x);
  if(Math.hypot(Math.min(dx,mazeWidth-dx),py-y)>.64)continue;
  if(maze.power>0){score+=200;music.mazeDefeat();maze.enemies[i]=mazeActor(...mazeHomes[i],e.type);maze.enemies[i].wait=3;}
  else if(maze.invuln<=0){health--;if(!health){mazeFinish(false);return;}mazeResetActors();mazeNotice(health+' hearts left');return;}
 }
}
// The reference artwork is used for the banner and masonry only. All moving
// characters, collectibles and the actual traversable maze are drawn live.
// Straight staggered masonry, aligned globally across adjacent wall cells.
function drawMazeBricks(left,top){
 ctx.save();ctx.beginPath();ctx.rect(left,top,mazeCell,mazeCell);ctx.clip();
 ctx.fillStyle='#21132f';ctx.fillRect(left,top,mazeCell,mazeCell);
 const bw=19,bh=10;
 for(let row=Math.floor((top-mazeTop)/bh);row*bh<top-mazeTop+mazeCell;row++){
  const y=mazeTop+row*bh, offset=(row%2)*bw/2;
  for(let col=Math.floor((left-mazeLeft-offset)/bw);col*bw+offset<left-mazeLeft+mazeCell;col++){
   const x=mazeLeft+col*bw+offset;
   const shade=((row*17+col*23)%5+5)%5;
   ctx.fillStyle=['#63427f','#704b8d','#795397','#674584','#6e4b88'][shade];
   ctx.fillRect(x+.6,y+.6,bw-1.2,bh-1.2);
   ctx.fillStyle='#a87dc5';ctx.fillRect(x+1,y+1,bw-2,1);
   ctx.fillStyle='#8960a6';ctx.fillRect(x+1,y+2,1,bh-4);
   ctx.fillStyle='#432a5c';ctx.fillRect(x+1,y+bh-2,bw-2,1);
   ctx.fillRect(x+bw-2,y+2,1,bh-4);
  }
 }
 ctx.restore();
}
function drawMaze(){
 ctx.drawImage(newWorldArt,0,0,newWorldArt.naturalWidth/3,newWorldArt.naturalHeight,0,0,576,892);
 ctx.fillStyle='#100a20df';ctx.fillRect(0,0,576,892);
 if(mazeBanner.complete && mazeBanner.naturalWidth){ctx.drawImage(mazeBanner,42,0,492,91);}
 else {spookyTitle('SPECIAL LEVEL',288,27,20);spookyTitle('The Phantom Maze',288,60,34);}
 const panelY=94;
 ctx.fillStyle='#1c112a';ctx.fillRect(91,panelY,394,33);ctx.strokeStyle='#bd895e';ctx.strokeRect(91.5,panelY+.5,393,32);
 write('♥'.repeat(health)+'♡'.repeat(3-health),140,116,21);
 write('SCORE '+score.toLocaleString(),276,116,16);
 write('✉ '+(maze.total-maze.letters.size)+' / '+maze.total,429,116,18);
 const half=mazeCell/2;
 // Draw the stone floor with inset seams and a purple illuminated wall surface.
 for(let y=0;y<mazeRows.length;y++)for(let x=0;x<mazeRows[y].length;x++){
  const left=mazeLeft+x*mazeCell,top=mazeTop+y*mazeCell,c=mazeRows[y][x];
  ctx.fillStyle=(x+y)%2?'#1b1328':'#20162e';ctx.fillRect(left,top,mazeCell,mazeCell);
  ctx.strokeStyle='#30223b';ctx.lineWidth=.65;ctx.strokeRect(left+.5,top+.5,mazeCell-1,mazeCell-1);
  if(c==='#'){
   drawMazeBricks(left,top);
   ctx.strokeStyle='#ae79cf';ctx.lineWidth=1.2;
   ctx.beginPath();
   if(mazeOpen(x,y-1)){ctx.moveTo(left,top+1);ctx.lineTo(left+mazeCell,top+1);}
   if(mazeOpen(x-1,y)){ctx.moveTo(left+1,top);ctx.lineTo(left+1,top+mazeCell);}
   ctx.stroke();
   ctx.strokeStyle='#110b20';ctx.lineWidth=2.5;ctx.beginPath();
   if(mazeOpen(x,y+1)){ctx.moveTo(left,top+mazeCell-1);ctx.lineTo(left+mazeCell,top+mazeCell-1);}
   if(mazeOpen(x+1,y)){ctx.moveTo(left+mazeCell-1,top);ctx.lineTo(left+mazeCell-1,top+mazeCell);}
   ctx.stroke();
  }else if(maze.letters.has(mazeKey(x,y))){
   ctx.save();ctx.translate(left+half,top+half);ctx.shadowColor='#ffbb53';ctx.shadowBlur=12;
   ctx.fillStyle='#ffbc4633';ctx.beginPath();ctx.arc(0,0,16+2*Math.sin(maze.elapsed*5),0,Math.PI*2);ctx.fill();
   ctx.strokeStyle='#ffc86b';ctx.lineWidth=1.3;
   for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(Math.cos(a)*15,Math.sin(a)*15);ctx.lineTo(Math.cos(a)*19,Math.sin(a)*19);ctx.stroke();}
   envelope(0,0);ctx.restore();
  }else if(maze.dots.has(mazeKey(x,y))){ctx.fillStyle='#ffe4a4';ctx.shadowColor='#e9b75e';ctx.shadowBlur=5;ctx.beginPath();ctx.arc(left+half,top+half,2.5,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;}
 }
 const center=(x,y)=>[mazeLeft+(x+.5)*mazeCell,mazeTop+(y+.5)*mazeCell];
 const [mx,my]=center(...mazeExit);
 ctx.save();ctx.shadowColor='#ffbc63';ctx.shadowBlur=maze.letters.size?5:22;ctx.globalAlpha=maze.letters.size?.82:1;
 ctx.drawImage(mailboxArt,mx-12,my-18,24,36);ctx.restore();
 if(!maze.letters.size&&!maze.letter){ctx.strokeStyle='#ffdfa0';ctx.lineWidth=2;ctx.beginPath();ctx.arc(mx,my,16+2*Math.sin(maze.elapsed*6),0,Math.PI*2);ctx.stroke();}
 maze.enemies.forEach((e,i)=>{if(e.wait>0)return;const [x,y]=center(...mazePos(e));const f=enemyFrames[e.type][Number(Math.sin(maze.elapsed*9+i)>.35)];ctx.save();ctx.translate(x,y);ctx.scale(e.dir?.[0]===-1?-1:1,1);if(maze.power){ctx.globalAlpha=.65;ctx.shadowColor='#7deaff';ctx.shadowBlur=10;}const w=e.type==='bat'?42:36,h=e.type==='wisp'?39:32;ctx.drawImage(enemyArt,...f.source,-w/2,-h/2,w,h);ctx.restore();});
 const [px,py]=center(...mazePos(maze.p));drawSpectralTrail(.72);ctx.save();ctx.translate(px,py);ctx.scale(maze.p.dir?.[0]===-1?-1:1,1);ctx.globalAlpha=maze.invuln>0&&Math.sin(maze.elapsed*24)>0?.45:1;ctx.shadowColor=maze.power?'#7deaff':'#c4a3ff';ctx.shadowBlur=maze.power?15:5;ctx.drawImage(ghost,-22,-20,44,40);ctx.restore();
 ctx.fillStyle='#180f26';ctx.fillRect(89,822,484,66);ctx.strokeStyle='#ab7955';ctx.strokeRect(89.5,822.5,483,65);
 write(maze.noticeTime>0?maze.notice:maze.power>0?'Spirit power · '+Math.ceil(maze.power)+'s':maze.letters.size?'Collect the mail · Avoid the phantoms':'Return to the mailbox',331,847,19);
 write(maze.ready>0?'Get ready…':'Swipe or use joystick',331,872,16);
}

// Decorative lettering is confined to the special-stage introduction.
// Independent brick-breaker dimension; platform and maze data remain untouched.
let wall=null;
const wallBounds={left:20,right:556,top:145,bottom:824,paddle:690};
const wallClamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function startWall(carried=0){activeStage="wall";replayEntry=carried;
 score=carried;health=3;clearInput();resetSpectralTrail();setPhase(0);setAmmo(0);
 const bricks=[];const mailSlots=new Set([1,7,22,42]);const foes={10:'wisp',13:'bat',16:'wisp',28:'hound',34:'hound'};
 for(let r=0;r<5;r++)for(let c=0;c<9;c++){
  const i=r*9+c; const kind=mailSlots.has(i)?'mail':foes[i]?'enemy':'brick';
  bricks.push({x:35+c*57,y:218+r*49,w:53,h:34,kind,type:foes[i],hp:kind==='enemy'?2:1});
 }
 wall={entry:carried,bricks,mail:0,x:288,target:288,width:142,ready:1.4,elapsed:0,particles:[],trail:[],pointer:null,notice:'',noticeTime:0};
 wallServe();mode='wallIntro';portalTime=0;mazeControls(true);mazeIntroControls(true);panel.hidden=true;objective.hidden=true;thumbZone.hidden=gamepad.hidden=true;document.querySelector('#dispatch').hidden=true;music.stop();music.portal();status.value='Special level: The Cursed Wall. Break bricks and recover four letters.';
}
function wallServe(){wall.ready=1.4;wall.ball={x:wall.x,y:wallBounds.paddle-20,vx:155,vy:-290,r:8};wall.trail=[];}
function wallAim(e){const rect=canvas.getBoundingClientRect();wall.target=wallClamp((e.clientX-rect.left)*576/rect.width,wallBounds.left+wall.width/2,wallBounds.right-wall.width/2);}
function wallResult(won){
 mode='wallDone';mazeIntroControls(false);music.stop();clearInput();panel.hidden=false;gamepad.hidden=thumbZone.hidden=true;heading.textContent=won?'All routes delivered!':'Out of hearts';instructions.textContent=won?'All four letters recovered. Final score: '+score.toLocaleString():'Retry The Cursed Wall with three hearts.';start.textContent=won?'Back to dispatch':'Retry special level';start.onclick=won?openDispatch:()=>startWall(wall.entry);status.value=heading.textContent;
}
function wallHit(brick){
 if(--brick.hp>0){music.shot();return;}
 wall.bricks.splice(wall.bricks.indexOf(brick),1);
 score+=brick.kind==='mail'?100:brick.kind==='enemy'?200:30;
 if(brick.kind==='mail'){wall.mail++;music.orb();wall.notice='Mail recovered · '+wall.mail+' / 4';wall.noticeTime=1.8;}
 else if(brick.kind==='enemy')music.mazeDefeat();else music.defeat();
 for(let i=0;i<9;i++)wall.particles.push({x:brick.x+brick.w/2,y:brick.y+brick.h/2,vx:(Math.random()-.5)*180,vy:(Math.random()-.5)*150,life:.45,color:brick.kind==='mail'?'#ffd48a':'#b68af8'});
 if(mode==='wall'&&wall.mail===4){score+=500;recordStage('wall');if(playMode==='replay'){mazeIntroControls(false);showResult('Special delivery complete!','Score '+score.toLocaleString(),'BACK TO SELECTION',returnToReplayPicker);music.delivery();return;}mode='wallReturn';portalTime=0;music.stop();music.portal();mazeIntroControls(true);clearInput();status.value='All four letters recovered. Returning through the veil.';}
}
function tickWall(dt){
 wall.elapsed+=dt;wall.noticeTime-=dt;
 const key=Number(held.has('right'))-Number(held.has('left'));
 if(key)wall.target=wall.x+key*520*dt;
 wall.target=wallClamp(wall.target,wallBounds.left+wall.width/2,wallBounds.right-wall.width/2);
 wall.x+=wallClamp(wall.target-wall.x,-900*dt,900*dt);
 for(const p of wall.particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=150*dt;}wall.particles=wall.particles.filter(p=>p.life>0);
 const b=wall.ball;
 if(wall.ready>0){wall.ready-=dt;b.x=wall.x;b.y=wallBounds.paddle-20;return;}
 wall.trail.push([b.x,b.y]);if(wall.trail.length>12)wall.trail.shift();
 const steps=Math.max(1,Math.ceil(dt*Math.hypot(b.vx,b.vy)/3)), h=dt/steps;
 for(let i=0;i<steps&&mode==='wall';i++){
  const ox=b.x,oy=b.y;b.x+=b.vx*h;b.y+=b.vy*h;
  if(b.x-b.r<wallBounds.left){b.x=wallBounds.left+b.r;b.vx=Math.abs(b.vx);}
  if(b.x+b.r>wallBounds.right){b.x=wallBounds.right-b.r;b.vx=-Math.abs(b.vx);}
  if(b.y-b.r<wallBounds.top){b.y=wallBounds.top+b.r;b.vy=Math.abs(b.vy);}
  if(b.vy>0&&oy+b.r<=wallBounds.paddle&&b.y+b.r>=wallBounds.paddle&&Math.abs(b.x-wall.x)<=wall.width/2+b.r){
   const u=wallClamp((b.x-wall.x)/(wall.width/2),-1,1),speed=Math.min(470,Math.hypot(b.vx,b.vy)+6);let angle=u*1.08;if(Math.abs(angle)<.18)angle=(angle<0?-1:1)*.18;
   b.vx=Math.sin(angle)*speed;b.vy=-Math.cos(angle)*speed;b.y=wallBounds.paddle-b.r-.1;music.shot();
  }
  const hit=wall.bricks.find(q=>b.x+b.r>q.x&&b.x-b.r<q.x+q.w&&b.y+b.r>q.y&&b.y-b.r<q.y+q.h);
  if(hit){if(oy+b.r<=hit.y||oy-b.r>=hit.y+hit.h){b.vy=-b.vy;b.y=oy;}else{b.vx=-b.vx;b.x=ox;}wallHit(hit);if(mode!=='wall')return;}
  if(b.y-b.r>wallBounds.bottom){health--;music.hit();if(!health){wallResult(false);return;}wallServe();return;}
 }
}
function drawWall(){
 ctx.drawImage(newWorldArt,0,0,newWorldArt.naturalWidth/3,newWorldArt.naturalHeight,0,0,576,892);
 ctx.fillStyle='#10091bbb';ctx.fillRect(0,0,576,892);
 if(wallBanner.complete&&wallBanner.naturalWidth)ctx.drawImage(wallBanner,70,0,436,93);else{spookyTitle('SPECIAL LEVEL',288,27,20);spookyTitle('The Cursed Wall',288,60,34);}
 ctx.fillStyle='#1c112a';ctx.fillRect(91,94,394,33);ctx.strokeStyle='#bd895e';ctx.strokeRect(91.5,94.5,393,32);
 write('♥'.repeat(health)+'♡'.repeat(3-health),140,116,21);write('SCORE '+score.toLocaleString(),276,116,16);write('✉ '+wall.mail+' / 4',429,116,18);
 ctx.strokeStyle='#8b57b2';ctx.lineWidth=12;ctx.strokeRect(13,138,550,690);ctx.strokeStyle='#d0a0dd';ctx.lineWidth=1;ctx.strokeRect(19,144,538,678);
 for(const q of wall.bricks){
  const g=ctx.createLinearGradient(q.x,q.y,q.x,q.y+q.h);g.addColorStop(0,q.kind==='mail'?'#9b6734':'#9568b6');g.addColorStop(.35,q.kind==='mail'?'#543126':'#67418a');g.addColorStop(1,'#32203f');ctx.fillStyle=g;ctx.fillRect(q.x,q.y,q.w,q.h);ctx.strokeStyle=q.kind==='mail'?'#ffce78':'#b88bd1';ctx.lineWidth=q.kind==='mail'?2:1;ctx.strokeRect(q.x+.5,q.y+.5,q.w-1,q.h-1);
  if(q.kind==='mail'){ctx.save();ctx.shadowColor='#ffb74e';ctx.shadowBlur=12;write('✉',q.x+q.w/2,q.y+26,29);ctx.restore();}
  else if(q.kind==='enemy'){const f=enemyFrames[q.type][0];ctx.drawImage(enemyArt,...f.source,q.x+5,q.y+2,q.w-10,q.h-4);if(q.hp===1){ctx.strokeStyle='#efab95';ctx.strokeRect(q.x+2,q.y+2,q.w-4,q.h-4);}}
  else{ctx.strokeStyle='#32213e';ctx.beginPath();ctx.moveTo(q.x,q.y+17);ctx.lineTo(q.x+q.w,q.y+17);ctx.moveTo(q.x+q.w*.34,q.y);ctx.lineTo(q.x+q.w*.34,q.y+17);ctx.moveTo(q.x+q.w*.67,q.y+17);ctx.lineTo(q.x+q.w*.67,q.y+q.h);ctx.stroke();}
 }
 for(const p of wall.particles){ctx.globalAlpha=Math.min(1,p.life*3);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,4,4);}ctx.globalAlpha=1;
 const b=wall.ball;wall.trail.forEach(([x,y],i)=>{ctx.globalAlpha=(i+1)/wall.trail.length*.4;ctx.fillStyle='#b58aff';ctx.beginPath();ctx.arc(x,y,2+i*.2,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;
 ctx.save();ctx.shadowColor='#c482ff';ctx.shadowBlur=18;ctx.fillStyle='#e4c1ff';ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);ctx.fill();ctx.restore();
 ctx.save();ctx.shadowColor='#a76bff';ctx.shadowBlur=19;ctx.strokeStyle='#c4a4ff';ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(wall.x-wall.width/2,wallBounds.paddle);ctx.quadraticCurveTo(wall.x,wallBounds.paddle+7,wall.x+wall.width/2,wallBounds.paddle);ctx.stroke();ctx.strokeStyle='#fff0ff';ctx.lineWidth=3;ctx.stroke();ctx.drawImage(ghost,wall.x-31,wallBounds.paddle-35,62,56);ctx.restore();
 write(wall.ready>0?'Get ready…':wall.noticeTime>0?wall.notice:(4-wall.mail)+' letters remaining',288,849,20);write('Drag left or right · Recover all four letters',288,875,16);
}

function spookyTitle(text,x,y,size){
 ctx.save();ctx.font='700 '+size+'px Papyrus, Georgia, serif';ctx.textAlign='center';
 ctx.lineJoin='round';ctx.strokeStyle='#40234d';ctx.lineWidth=3;
 ctx.shadowColor='#b477e8';ctx.shadowBlur=16;ctx.fillStyle='#ffe0a8';
 ctx.strokeText(text,x,y);ctx.fillText(text,x,y);ctx.restore();
}
const invasionBG=new Image(); invasionBG.src='./assets/invasion-bg.png';
const invasionGhost=new Image(); invasionGhost.src='./assets/invasion-ghost.png';
const invPatterns=[['...####...','..######..','.########.','##.####.##','##########','..##..##..','.##....##.'],['..#.....#..','...#...#...','..#######..','.##.###.##.','###########','#.#######.#','#.#.....#.#','...##.##...'],['...#####...','.#########.','###########','###.###.###','###########','..###.###..','..#.....#..']];
const invColors=['#bc6dff','#42e8ff','#69ff78','#ffd451','#ff525b'];
let invasion=null;
function startInvasion(carried=0){activeStage="invasion";replayEntry=carried;
 score=carried;health=3;clearInput();setPhase(0);setAmmo(0);resetSpectralTrail();
 invasion={entry:carried,x:288,target:288,y:739,dir:1,shift:0,drop:0,elapsed:0,ready:1.2,fire:0,enemyFire:1.2,mail:0,shots:[],hostile:[],particles:[],pointer:null,invuln:0,foes:[]};
 for(let r=0;r<5;r++)for(let c=0;c<6;c++)invasion.foes.push({x:83+c*82,y:208+r*65,row:r,mail:[[1,0],[1,5],[3,3],[4,0]].some(([a,b])=>a===r&&b===c),alive:true});
 mode='invasionIntro';portalTime=0;mazeControls(false);mazeIntroControls(true);panel.hidden=true;objective.hidden=true;gamepad.hidden=thumbZone.hidden=true;document.querySelector('#dispatch').hidden=true;music.stop();music.portal();status.value='Special level III: Phantom Invasion.';
}
function invasionAim(e){const r=canvas.getBoundingClientRect();invasion.target=Math.max(42,Math.min(534,(e.clientX-r.left)*576/r.width));}
function invasionControls(on){document.getElementById("gas-control").hidden=!(on&&mode==='race');shootButton.style.setProperty('display','');canvas.closest('main').classList.toggle('invasion-mode',on);gamepad.hidden=!on;shootButton.hidden=!on;shootButton.setAttribute('aria-label','Shoot');}
function invasionEnd(won){invasionControls(false);clearInput();music.stop();if(won){score+=500;recordStage('invasion');if(playMode==='replay'){showResult('Special delivery complete!','Score '+score.toLocaleString(),'BACK TO SELECTION',returnToReplayPicker);music.delivery();return;}mode='invasionReturn';portalTime=0;mazeIntroControls(true);music.portal();return;}mode='invasionDone';heading.textContent='Out of hearts';instructions.textContent='Retry Phantom Invasion with three hearts.';start.textContent='Retry special level';start.onclick=()=>startInvasion(invasion.entry);panel.hidden=false;}
function tickInvasion(dt){const v=invasion;v.elapsed+=dt;v.invuln=Math.max(0,v.invuln-dt);if(v.ready>0){v.ready-=dt;return;}
 const direction=stick?.direction||Number(held.has('right'))-Number(held.has('left'));v.x=Math.max(42,Math.min(534,v.x+direction*290*dt));
 const live=v.foes.filter(f=>f.alive);if(!live.length){invasionEnd(true);return;}
 v.shift+=v.dir*(23+(30-live.length)*1.7)*dt;if(live.some(f=>f.x+v.shift<27||f.x+v.shift>549)){v.shift-=v.dir*(23+(30-live.length)*1.7)*dt;v.dir*=-1;v.drop+=17;}
 if(live.some(f=>f.y+v.drop>v.y-35)){invasionEnd(false);return;}
 v.fire=Math.max(0,v.fire-dt);
 v.enemyFire-=dt;if(v.enemyFire<=0){v.enemyFire=.75+Math.random()*.65;const f=live[Math.floor(Math.random()*live.length)];v.hostile.push({x:f.x+v.shift,y:f.y+v.drop+20});}
 for(const s of v.shots){s.y-=470*dt;for(const f of [...live].reverse()){if(!f.alive||s.hit)continue;if(Math.abs(s.x-f.x-v.shift)<23&&Math.abs(s.y-f.y-v.drop)<19){s.hit=true;f.alive=false;score+=f.mail?100:30;music.mazeDefeat();if(f.mail){v.mail++;music.orb();}for(let k=0;k<12;k++)v.particles.push({x:f.x+v.shift,y:f.y+v.drop,vx:(Math.random()-.5)*180,vy:(Math.random()-.5)*180,t:.4,c:invColors[f.row]});if(v.mail===4){invasionEnd(true);return;}}}}
 v.shots=v.shots.filter(s=>!s.hit&&s.y>95);for(const s of v.hostile){s.y+=240*dt;if(v.invuln<=0&&Math.abs(s.x-v.x)<26&&Math.abs(s.y-v.y)<35){s.hit=true;health--;v.invuln=1.4;music.invasionHit();if(!health){invasionEnd(false);return;}}}v.hostile=v.hostile.filter(s=>!s.hit&&s.y<892);
 for(const p of v.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.t-=dt;}v.particles=v.particles.filter(p=>p.t>0);
}
function drawInvasion(){const v=invasion;ctx.drawImage(invasionBG,0,0,576,892);ctx.fillStyle='rgba(5,12,29,.12)';ctx.fillRect(0,0,576,892);
 for(const f of v.foes){if(!f.alive)continue;const x=f.x+v.shift,y=f.y+v.drop,pat=invPatterns[f.row%3],c=invColors[f.row],px=4;ctx.save();ctx.translate(x,y);ctx.shadowColor=c;ctx.shadowBlur=9;ctx.fillStyle=c;pat.forEach((line,j)=>[...line].forEach((k,i)=>{if(k==='#'){ctx.fillRect((i-line.length/2)*px,(j-pat.length/2)*px,px-.35,px-.35);}}));ctx.restore();if(f.mail){ctx.save();ctx.shadowColor='#ffcf73';ctx.shadowBlur=9;ctx.drawImage(hudArt.envelope,x-13,y+15,26,20);ctx.restore();}}
 for(const s of [...v.shots,...v.hostile]){ctx.save();const hostile=v.hostile.includes(s);ctx.shadowColor=hostile?'#ff6a79':'#4cbaff';ctx.shadowBlur=12;ctx.fillStyle=hostile?'#ff9a97':'#e2f7ff';ctx.fillRect(s.x-3,s.y-9,6,18);ctx.restore();}
 for(const p of v.particles){ctx.save();ctx.globalAlpha=p.t/.4;ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,4,4);ctx.restore();}
 ctx.save();ctx.shadowColor='#83c9ff';ctx.shadowBlur=12;ctx.globalAlpha=v.invuln&&Math.sin(v.elapsed*24)>0?.45:1;ctx.drawImage(invasionGhost,v.x-37,v.y-55,74,110);ctx.restore();
 ctx.drawImage(hudArt.side,58,14,180,68);ctx.drawImage(hudArt.side,355,14,164,68);ctx.drawImage(hudArt.center,174,3,228,90);for(let i=0;i<3;i++){ctx.save();ctx.globalAlpha=i<health?1:.23;ctx.drawImage(hudArt.heart,87+i*25,29,23,24);ctx.restore();}ctx.drawImage(hudArt.envelope,410,29,27,24);
 fitWrite('SCORE '+score.toLocaleString(),123,61,12,101,9,'#fff9eb');fitWrite('SPECIAL LEVEL III',288,38,17,180,12,'#fff9eb');fitWrite('Phantom Invasion',288,62,17,188,10,'#fff9eb');fitWrite(v.mail+' / 4',469,48,20,67,12,'#fff9eb');
 if(v.ready>0)fitWrite('Get ready…',288,635,24,400,12,'#fff9eb');
 fitWrite('Recover four letters',288,857,15,220,11,'#fff9eb');}


let pang=null;
const pangFloor=785;
function pangFloatY(){return 746+Math.sin(pang.elapsed*4)*2;}
const pangColors=['#ad53f4','#fb426e','#36aaff','#bd6bff'];
// Each marked parent passes exactly one letter to a child. The remaining
// two letters enter later, once the arena has room for more bubbles.
function pangSpawn(c,generation,side){
 const r=[68,38,22][generation],speed=(c===2?1.15:1)*[100,135,165][generation];
 return {x:side<0?436:140,y:180,r,vx:side*speed,vy:0,mail:true,c,generation};
}
function pangReinforce(){
 const v=pang;if(v.nextLetter>=2)return;
 const capacity=v.bubbles.reduce((n,b)=>n+2**(2-b.generation),0);
 if(v.bubbles.length>3||capacity>6)return;
 const empty=v.bubbles.length===0;
 if(!empty&&(v.mail<v.nextLetter+1||v.activeTime<[12,24][v.nextLetter]))return;
 v.bubbles.push(pangSpawn(v.nextLetter===0?2:1,1,v.nextLetter===0?-1:1));v.nextLetter++;
}
function startPang(carried=0){activeStage="pang";replayEntry=carried;
 score=carried;health=3;clearInput();setPhase(0);setAmmo(0);resetSpectralTrail();
 pang={entry:carried,x:288,facing:1,ready:1.5,mail:0,chain:null,elapsed:0,invuln:0,particles:[],activeTime:0,nextLetter:0,bubbles:[pangSpawn(1,0,1),pangSpawn(2,0,-1)]};
 mode='pangIntro';portalTime=0;mazeControls(false);mazeIntroControls(true);panel.hidden=true;objective.hidden=true;gamepad.hidden=thumbZone.hidden=true;document.querySelector('#dispatch').hidden=true;music.stop();music.portal();status.value='Special level IV: The Haunted Bubbles.';
}
function pangEnd(won){invasionControls(false);clearInput();music.stop();if(won){score+=500;recordStage('pang');if(playMode==='replay'){showResult('Special delivery complete!','Score '+score.toLocaleString(),'BACK TO SELECTION',returnToReplayPicker);music.delivery();return;}mode='pangReturn';portalTime=0;mazeIntroControls(true);music.portal();return;}mode='pangDone';showResult('Out of hearts','Retry The Haunted Bubbles with three hearts.','Retry special level',()=>startPang(pang.entry));mode='pangDone';}
function popPang(b){
 const v=pang,index=v.bubbles.indexOf(b);if(mode!=='pang'||index<0)return;
 v.bubbles.splice(index,1);score+=30;music.pop();
 for(let j=0;j<18;j++){const a=j*Math.PI/9;v.particles.push({x:b.x,y:b.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,t:.45,c:pangColors[b.c]});}
 if(b.generation<2){const generation=b.generation+1,r=generation===1?38:22;
  for(const d of [-1,1])v.bubbles.push({x:Math.max(r+10,Math.min(566-r,b.x+d*r*.65)),y:Math.max(102+r,Math.min(pangFloor-r,b.y)),r,vx:d*(generation===1?135:165)*(b.c===2?1.15:1),vy:-220,mail:b.mail&&d===1,c:b.c,generation});
 }else if(b.mail){v.mail++;score+=100;music.orb();if(v.mail===4)pangEnd(true);}
}
function tickPang(dt){const v=pang;v.elapsed+=dt;v.invuln=Math.max(0,v.invuln-dt);if(v.ready>0){v.ready-=dt;return;}v.activeTime+=dt;pangReinforce();const d=stick?.direction||Number(held.has('right'))-Number(held.has('left'));if(Math.abs(d)>.05)v.facing=Math.sign(d);v.x=Math.max(35,Math.min(541,v.x+d*290*dt));if(v.chain){v.chain.y-=650*dt;v.chain.age+=dt;if(v.chain.y<105||v.chain.age>1.2)v.chain=null;}
 for(const b of [...v.bubbles]){b.x+=b.vx*dt;b.vy+=470*dt;b.y+=b.vy*dt;if(b.x<b.r+10||b.x>566-b.r){b.x=Math.max(b.r+10,Math.min(566-b.r,b.x));b.vx*=-1;}if(b.y>b.r&&b.y+b.r>=pangFloor){b.y=pangFloor-b.r;b.vy=-Math.sqrt(2*470*(b.r>40?460:b.r>24?300:145));}if(b.y-b.r<102){b.y=102+b.r;b.vy=Math.abs(b.vy);}if(v.chain&&Math.abs(b.x-v.chain.x)<b.r+3&&b.y+b.r>=v.chain.y&&b.y-b.r<=v.chain.base){v.chain=null;popPang(b);if(mode!=='pang')return;continue;}if(v.invuln<=0&&Math.hypot(b.x-v.x,b.y-pangFloatY())<b.r+23){health--;v.invuln=1.8;music.hit();if(!health){pangEnd(false);return;}}}
 for(const p of v.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.t-=dt;}v.particles=v.particles.filter(p=>p.t>0);
}
function drawPang(){const v=pang;ctx.drawImage(pangBG,0,0,576,892);ctx.fillStyle='#0c102030';ctx.fillRect(0,0,576,892);texture(0,pangFloor,576,32,150,550,113,37);ctx.fillStyle='#ccad8b';ctx.fillRect(0,pangFloor,576,2);
 for(const b of v.bubbles){ctx.save();ctx.translate(b.x,b.y);const r=b.r;const palette=[['#300b61','#610c9a','#a82cf0','#e07aff'],['#69071c','#b20c32','#f03459','#ff859a'],['#06376f','#075ba8','#168cf1','#74d9ff'],['#300b61','#610c9a','#a82cf0','#e07aff']][b.c];const n=32,step=2*r/n;for(let iy=0;iy<n;iy++)for(let ix=0;ix<n;ix++){const x=(ix+.5)/16-1,y=(iy+.5)/16-1,d=Math.hypot(x,y);if(d>1)continue;let k=d>.94?3:d>.85?2:0;if(y>.40&&x>.10)k=Math.max(k,2);else if(y>.18||x<-.65)k=Math.max(k,1);let color=palette[k];if(Math.hypot((x+.40)/.23,(y+.48)/.32)<1)color='#fff5ff';else if(Math.hypot((x-.48)/.22,(y-.53)/.12)<1)color=palette[3];ctx.fillStyle=color;ctx.fillRect(-r+ix*step,-r+iy*step,step+.25,step+.25);}if(b.mail){ctx.imageSmoothingEnabled=false;ctx.drawImage(hudArt.envelope,-r*.35,-r*.26,r*.7,r*.52);}ctx.restore();}
 if(v.chain){ctx.save();ctx.shadowColor='#33baff';ctx.shadowBlur=8;ctx.lineWidth=2.5;const top=v.chain.y,base=v.chain.base,phase=v.chain.age*24;for(let k=0;k<2;k++){ctx.strokeStyle=k?'#bd8bff':'#85eaff';ctx.beginPath();for(let y=top;y<=base;y+=2){const x=v.chain.x+5*Math.sin((y-top)*.24-phase+k*Math.PI);if(y===top)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();}ctx.shadowBlur=3;ctx.strokeStyle='#a4ceec';ctx.lineWidth=1;for(let y=top+6;y<base;y+=10){const dx=5*Math.sin((y-top)*.24-phase);ctx.beginPath();ctx.moveTo(v.chain.x-dx,y);ctx.lineTo(v.chain.x+dx,y);ctx.stroke();}ctx.translate(v.chain.x,v.chain.y);ctx.strokeStyle='#e7faff';ctx.lineWidth=3;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(0,12);ctx.lineTo(0,-10);ctx.moveTo(-12,7);ctx.quadraticCurveTo(-14,-2,0,-10);ctx.quadraticCurveTo(14,-2,12,7);ctx.lineTo(7,2);ctx.moveTo(-12,7);ctx.lineTo(-7,2);ctx.stroke();ctx.restore();}
 for(const p of v.particles){ctx.save();ctx.globalAlpha=p.t/.45;ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,4,4);ctx.restore();}drawSpectralTrail(.8);ctx.save();ctx.translate(v.x,pangFloatY());ctx.scale(v.facing||1,1);ctx.globalAlpha=v.invuln&&Math.sin(v.elapsed*24)>0?.45:1;ctx.shadowColor='#85baff';ctx.shadowBlur=9;ctx.imageSmoothingEnabled=false;ctx.drawImage(pangGhost,-52,-61,71,96);ctx.restore();
 ctx.drawImage(hudArt.side,58,14,180,68);ctx.drawImage(hudArt.side,355,14,164,68);ctx.drawImage(hudArt.center,174,3,228,90);for(let i=0;i<3;i++){ctx.save();ctx.globalAlpha=i<health?1:.23;ctx.drawImage(hudArt.heart,87+i*25,29,23,24);ctx.restore();}ctx.drawImage(hudArt.envelope,410,29,27,24);fitWrite('SCORE '+score.toLocaleString(),123,61,12,101,9,'#fff9eb');fitWrite('SPECIAL LEVEL IV',288,38,17,180,12,'#fff9eb');fitWrite('The Haunted Bubbles',288,62,17,188,10,'#fff9eb');fitWrite(v.mail+' / 4',469,48,20,67,12,'#fff9eb');fitWrite('Recover four letters',288,857,15,220,11,'#fff9eb');if(v.ready>0)fitWrite('Get ready…',288,650,23,220,11,'#fff9eb');}

function drawWallThumbHint(cx, cy, t){
 const slide=Math.sin(t*2.8);
 const thumbX=cx+slide*72;
 ctx.save();
 ctx.globalAlpha=.96;
 ctx.shadowColor='#7dcfff';
 ctx.shadowBlur=10;
 ctx.fillStyle='rgba(27,18,49,.88)';
 ctx.strokeStyle='#b8d8ff';
 ctx.lineWidth=3;
 ctx.beginPath();
 ctx.moveTo(cx-96, cy-22);
 ctx.lineTo(cx+96, cy-22);
 ctx.quadraticCurveTo(cx+118, cy-22, cx+118, cy);
 ctx.quadraticCurveTo(cx+118, cy+22, cx+96, cy+22);
 ctx.lineTo(cx-96, cy+22);
 ctx.quadraticCurveTo(cx-118, cy+22, cx-118, cy);
 ctx.quadraticCurveTo(cx-118, cy-22, cx-96, cy-22);
 ctx.fill();
 ctx.stroke();
 ctx.shadowBlur=0;
 ctx.strokeStyle='rgba(196,230,255,.9)';
 ctx.lineWidth=4;
 ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(cx-78,cy);ctx.lineTo(cx+78,cy);ctx.stroke();
 for(const dir of [-1,1]){
  const ax=cx+dir*94;
  ctx.beginPath();
  ctx.moveTo(ax,cy);
  ctx.lineTo(ax-dir*12,cy-9);
  ctx.lineTo(ax-dir*12,cy+9);
  ctx.closePath();
  ctx.fillStyle='#d9eeff';
  ctx.fill();
 }
 ctx.save();
 ctx.translate(thumbX, cy);
 ctx.shadowColor='#ffd6ea';
 ctx.shadowBlur=12;
 ctx.fillStyle='#ffe5ef';
 ctx.beginPath();ctx.ellipse(0,0,18,22,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#ffd1df';
 ctx.beginPath();ctx.ellipse(11,-4,8,10,-.55,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.68)';
 ctx.beginPath();ctx.ellipse(-5,-8,6,8,.4,0,Math.PI*2);ctx.fill();
 ctx.restore();
 ctx.fillStyle='#fff7ea';
 write('Slide left and right',cx,cy+42,16);
 ctx.restore();
}

function drawMazeIntro(){
 const pangPortal=mode==='pangIntro'||mode==='pangReturn';
 const invPortal=mode==='invasionIntro'||mode==='invasionReturn';
 const wallPortal=mode==='wallIntro'||mode==='wallReturn';
 const returning=mode==='pangReturn'||mode==='mazeReturn'||mode==='wallReturn'||mode==='invasionReturn';
 const t=portalTime, p=Math.min(1,t/2.4);
 ctx.fillStyle='#10091e';ctx.fillRect(0,0,576,892);
 if(t<2.4){
  ctx.save();ctx.translate(288,446);ctx.rotate(t*(returning?-2.7:2.7));
  for(let arm=0;arm<4;arm++){
   ctx.beginPath();ctx.strokeStyle=['#a76ee7','#7359b9','#d0adff','#e6bd79'][arm];ctx.lineWidth=4;
   for(let j=0;j<=180;j++){const angle=j*.095+arm*Math.PI/2;const r=j*2.6*(.7+p*.5);const x=Math.cos(angle)*r,y=Math.sin(angle)*r;if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();
  }
  ctx.restore();
  // Use exactly the same extracted mailman sprite as regular gameplay.
  // Keep his face and mailbag upright and recognizable as he enters the vortex.
  ctx.save();ctx.translate(288,446);
  const orbit=62*Math.sin(Math.PI*p);ctx.translate(Math.cos(t*5)*orbit,Math.sin(t*5)*orbit);
  ctx.rotate(.18*Math.sin(t*5));const scale=1.65*Math.max(.025,returning?p*p:1-p*p);ctx.scale(scale,scale);
  ctx.shadowColor='#c4a3ff';ctx.shadowBlur=18;
  ctx.drawImage(ghost,-ghost.width/2,-ghost.height/2);ctx.restore();
  write(returning?'Returning through the veil…':'Beyond the veil…',288,690,26);
 }else if(returning){
  spookyTitle('SPECIAL DELIVERY COMPLETE',288,330,29);
  spookyTitle(pangPortal?'Returning to Level 13':invPortal?'Returning to Level 10':wallPortal?'Returning to Level 7':'Returning to Level 4',288,410,35);
  write(pangPortal?levels[12].name:invPortal?levels[9].name:wallPortal?levels[6].name:levels[3].name,288,480,25);
 }else{
  spookyTitle(pangPortal?'SPECIAL LEVEL IV':invPortal?'SPECIAL LEVEL III':'SPECIAL LEVEL',288,320,30);spookyTitle(pangPortal?'The Haunted Bubbles':invPortal?'Phantom Invasion':wallPortal?'The Cursed Wall':'The Phantom Maze',288,385,43);
  write(pangPortal?'Pop the spectral bubbles':invPortal?'Defeat the invaders':wallPortal?'Break the cursed bricks':'Collect every letter',288,480,25);write(pangPortal?'Recover the four letters':invPortal?'Recover the four letters':wallPortal?'Recover the four letters':'Return to the mailbox',288,520,25);
  write(pangPortal?'Joystick to move · Tap Shoot':invPortal?'Joystick to move · Tap Shoot':wallPortal?'Slide your thumb left or right to move the ghost':'Letters make enemies vulnerable!',288,575,21);
  if(wallPortal){
   write('Keep your thumb on the screen while sliding.',288,610,18);
   drawWallThumbHint(288,690,t);
  }
  if(!pangPortal&&!invPortal&&!wallPortal)write('Chase them during the 8-second power boost.',288,610,18);
 }
}
function drawGargoyle(x,y,w,h,flap=0){
 const f=Math.max(-1,Math.min(1,flap));
 ctx.save();ctx.translate(x,y);
 for(const side of [-1,1]){const left=side<0?0:.70,right=side<0?.30:1;const hinge=side<0?.30:.70;ctx.save();ctx.translate(w*hinge,h*.42);ctx.rotate(side*f*.16);ctx.scale(1-.12*Math.abs(f),1+.12*f);ctx.translate(-w*hinge,-h*.42);ctx.beginPath();ctx.rect(w*left,0,w*(right-left),h);ctx.clip();ctx.drawImage(gargoyleArt,0,0,w,h);ctx.restore();}
 ctx.save();ctx.beginPath();ctx.rect(w*.30,0,w*.40,h);ctx.clip();ctx.drawImage(gargoyleArt,0,0,w,h);ctx.restore();ctx.restore();
}
const RACE_MAIL_GOAL=10, RACE_TOP_SPEED=204, RACE_TIME_LIMIT=35;
const RACE_PLAYER_LIMIT=1.62, RACE_AI_LIMIT=.72;
function roadside(j,side){return {z:j*42,x:side*(1.25+(j%3)*.19),kind:j%4===0?'tree':j%3===0?'lamp':'grave',j};}
function raceContact(oldD,oldX,d,x,o,depth,width){let lo=0,hi=1;for(const [start,delta,min,max] of [[oldD,d-oldD,o.z-depth,o.z+depth],[oldX,x-oldX,o.x-width,o.x+width]]){if(Math.abs(delta)<1e-9){if(start<min||start>max)return false;}else{const a=(min-start)/delta,b=(max-start)/delta;lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));}}return lo<=hi;}

let race;
function resetRaceControls(){document.querySelector('#race-pause').hidden=true;if(race)race.paused=false;canvas.closest('main').classList.remove('race-mode');if(race)race.gasPointer=null;invasionControls(false);clearInput();}
function startRace(carried=0){activeStage="race";replayEntry=carried;resetRaceControls();mazeControls(false);clearInput();score=carried;panel.classList.remove("race-title","race-finish","race-win","race-lose","campaign-victory");race={warningSecond:6,treeCooldown:0,entry:carried,x:0,d:0,t:0,mail:0,ready:3,light:3,items:[],slow:0,speed:0,gasPointer:null,bump:0,kick:0,skid:0,skidDir:0,mailFlash:0,mailPopupText:'',mailPopupT:0};for(let i=0,z=160;i<36;i++,z+=260+Math.random()*65){race.items.push({z,x:[-.55,.45,0,.65,-.35,.1][Math.floor(Math.random()*6)],kind:'mail',taken:false});}for(let z=330+Math.random()*180;z<11500;z+=330+Math.random()*500){if(race.items.some(o=>Math.abs(o.z-z)<55))continue;race.items.push({z,x:Math.random()*1.4-.7,kind:'oil',taken:false,shape:Array.from({length:15},(_,i)=>{const a=i*Math.PI*2/15,k=.58+Math.random()*.5;return [Math.cos(a)*43*k,Math.sin(a)*14*k-3];})});}race.rivals=['pumpkin','bone','gargoyle','raven','vampire','frankenstein','mummy'].map((driver,i)=>({driver,z:35+Math.floor(i/2)*34,x:[-.57,.57,-.57,.57,-.57,.57,0][i],speed:[162,181,190,183,194,155,171][i],phase:i*1.7,agility:[.24,.32,.12,.43,.35,.10,.39][i],frequency:[1.5,1.7,1.1,2.2,1.8,.9,2.5][i],mass:[1,1,1.4, .8,1,1.6,.9][i]}));race.items=race.items.filter(o=>o.kind!=='rival');health=3;mode='race';canvas.closest('main').classList.add('race-mode');panel.hidden=true;document.querySelector('#dispatch').hidden=true;objective.hidden=true;thumbZone.hidden=true;invasionControls(true);musicButton.hidden=false;document.querySelector('#route-menu').hidden=false;shootButton.hidden=true;shootButton.style.setProperty('display','none');music.stop();music.unlock();music.raceBeep();}
function endRace(won){resetRaceControls();musicButton.hidden=true;document.querySelector('#route-menu').hidden=true;music.stop();if(won){score+=500;recordStage('race');showRaceFinish();music.delivery();}else{showRaceFinish(false);}mode='raceDone';canvas.closest('main').classList.add('race-mode');}
function tickRace(dt){
 if(race.paused)return;
 const r=race, gas=r.gasPointer!==null||held.has('gas');
 if(r.ready>0){r.ready=Math.max(0,r.ready-dt);const light=Math.ceil(r.ready);if(light!==r.light){r.light=light;if(light)music.raceBeep();else{music.raceGo();music.play(7);}}return;}
 if(r.t>=RACE_TIME_LIMIT){endRace(false);return;}
 dt=Math.min(dt,RACE_TIME_LIMIT-r.t);
 r.t+=dt;const remaining=Math.ceil(RACE_TIME_LIMIT-r.t);if(remaining>=1&&remaining<=5&&remaining<r.warningSecond){r.warningSecond=remaining;music.raceBeep();}r.treeCooldown=Math.max(0,r.treeCooldown-dt);r.slow=Math.max(0,r.slow-dt);r.bump=Math.max(0,r.bump-dt);r.skid=Math.max(0,r.skid-dt);r.mailPopupT=Math.max(0,r.mailPopupT-dt);r.kick*=Math.exp(-dt*7);
 const target=gas?(r.skid>0?65:r.slow>0?80:r.bump>0?105:Math.abs(r.x)>1?92:RACE_TOP_SPEED):0;
 r.speed=target>r.speed?Math.min(target,r.speed+121*dt):Math.max(target,r.speed-85*dt);
 const oldD=r.d,oldX=r.x;
 r.d+=dt*r.speed;r.x=Math.max(-RACE_PLAYER_LIMIT,Math.min(RACE_PLAYER_LIMIT,r.x+((stick?.direction||Number(held.has('right'))-Number(held.has('left')))*1.5*(r.skid>0?.25:1)+r.kick+(r.skid>0?r.skidDir*1.05:0))*dt));

 for(const a of r.rivals){
  const oldGap=a.z-oldD, oldSide=a.x-oldX;
  a.bump=Math.max(0,(a.bump||0)-dt);a.z+=dt*a.speed*(a.bump>0?.75:1);
  a.x=Math.max(-RACE_AI_LIMIT,Math.min(RACE_AI_LIMIT,a.x+Math.sin(r.t*(a.frequency||1.5)+a.phase)*dt*(a.agility||.24)));
  const gap=a.z-r.d,side=a.x-r.x;

  // Swept longitudinal contact: do not tunnel through another kart.
  const crossed=oldGap*gap<=0;const fraction=crossed&&oldGap!==gap?oldGap/(oldGap-gap):1;
  const contactSide=oldSide+(side-oldSide)*fraction;
  if(dt>0&&(Math.abs(gap)<13||crossed)&&Math.abs(contactSide)<.34){
   let dir=contactSide>=0?-1:1;if(r.x+dir*.34<-RACE_PLAYER_LIMIT||r.x+dir*.34>RACE_PLAYER_LIMIT)dir=-dir;
   r.x=Math.max(-RACE_PLAYER_LIMIT,Math.min(RACE_PLAYER_LIMIT,a.x+dir*.35));
   // Keep rear-end impacts behind the rival and prevent overlap at the edge.
   if(Math.abs(r.x-a.x)<.33){r.d=a.z+(oldGap>=0?-14:14);}
   if(r.bump===0){r.speed*=.52;r.kick=dir*1.25;r.bump=.48;a.bump=.32/(a.mass||1);music.raceCrash();}
  }
 }
 // Roadside trunks use the same world coordinates as the visible sprites.
 if(dt>0&&r.treeCooldown===0){outer:for(let j=Math.max(4,Math.floor((Math.min(oldD,r.d)-16)/42));j<=Math.ceil((Math.max(oldD,r.d)+16)/42);j++){for(const side of [-1,1]){const o=roadside(j,side);if(o.kind!=='tree'||!raceContact(oldD,oldX,r.d,r.x,o,12,.22))continue;r.treeCooldown=1.4;r.bump=.48;r.slow=.8;r.speed*=.3;r.kick=-side*1.6;r.x=side*.98;music.raceCrash();break outer;}}}
 // Collision uses the same world lane and depth as the rendered envelope.
 for(const o of r.items){
  if(o.taken||o.missed)continue;
  const dz=r.d-oldD,dx=r.x-oldX,depth=o.kind==='mail'?18:12,width=o.kind==='mail'?.32:.29;
  let lo=0,hi=1;
  for(const [start,delta,min,max] of [[oldD,dz,o.z-depth,o.z+depth],[oldX,dx,o.x-width,o.x+width]]){
   if(Math.abs(delta)<1e-9){if(start<min||start>max){lo=1;hi=0;break;}}else{const a=(min-start)/delta,b=(max-start)/delta;lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));}
  }
  if(lo<=hi){o.taken=true;if(o.kind==='mail'){o.collected=true;r.mail=r.items.filter(item=>item.kind==='mail'&&item.collected).length;r.mailPopupText='+1 MAIL';r.mailPopupT=.95;score+=100;music.pickup();if(r.mail===RACE_MAIL_GOAL){endRace(true);return;}}else if(o.kind==='oil'){r.skid=1.15;r.skidDir=r.x>0?-1:1;r.speed*=.56;music.raceSkid();}}
  else if(o.z<r.d-depth)o.missed=true;
 }
 if(r.t>=RACE_TIME_LIMIT)endRace(false);
}
function racePoly(points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();}
function raceKart(x,y,s,kind){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const steer=kind==='player'?(stick?.direction||Number(held.has('right'))-Number(held.has('left'))):Math.sin(race.t*2+x)*.25;ctx.rotate(steer*.075+(kind==='player'&&race.skid>0?Math.sin(race.skid*13)*.32:0)+(kind==='player'&&race.bump>0?Math.sin(race.bump*45)*race.bump*.35:0));ctx.fillStyle='#100c2099';ctx.beginPath();ctx.ellipse(0,1,55,12,0,0,7);ctx.fill();const img=raceArt[kind]||raceArt.bone;const w=122;const h=w*img.naturalHeight/img.naturalWidth;ctx.translate(0,Math.sin(race.d*.21)*1.2);ctx.drawImage(img,-w/2,-h,w,h);if(race.ready<=0){for(const side of [-1,1]){const wx=side*w*.39;ctx.save();ctx.beginPath();ctx.rect(wx-w*.085,-h*.24,w*.17,h*.20);ctx.clip();for(let i=0;i<4;i++){const yy=-h*.24+((race.d*1.5+i*h*.06)%(h*.24));ctx.fillStyle='#77728c66';ctx.fillRect(wx-w*.075,yy,w*.15,2); }ctx.restore();}if(kind==='player'){for(let j=0;j<7;j++){ctx.globalAlpha=(1-j/7)*.6;ctx.fillStyle=j%2?'#b784ff':'#65caff';for(const side of [-1,1])ctx.fillRect(side*17+Math.sin(race.d*.12+j)*5,2+j*5,4+j*2,4+j);}ctx.globalAlpha=1;}}ctx.restore();}
function drawRace(){const r=race;const H=285,B=765;const curve=z=>230*Math.sin(z*.003)+100*Math.sin(z*.007);const center=p=>288+(curve(r.d+95*(1/p-1))-curve(r.d))*p-r.x*220*p;const half=p=>12+320*p;const y=p=>H+(B-H)*p;const proj=z=>95/(95+z);
ctx.fillStyle='#171348';ctx.fillRect(0,0,576,892);ctx.imageSmoothingEnabled=false;const atlas=raceArt.road;const shift=Math.sin(r.d*.002)*60;ctx.drawImage(raceArt.sky,-32+shift*.35,0,640,295);
for(let i=0;i<160;i++){let a=.018+i*.007856,b=a+.007856;const z=95*(1/a-1)+r.d;let stripe=Math.floor(z/16)%2;ctx.fillStyle=stripe?'#35504a':'#3e5c4e';ctx.fillRect(0,y(a),576,y(b)-y(a)+1);for(const k of [1.10,1])racePoly([[center(a)-half(a)*k,y(a)],[center(a)+half(a)*k,y(a)],[center(b)+half(b)*k,y(b)],[center(b)-half(b)*k,y(b)]],k>1?(stripe?'#e9d4dc':'#a62f58'):(stripe?'#595579':'#514d70'));for(let j=-5;j<5;j++){const off=(j+.5*(stripe))*0.2;const col=(j+Math.floor(z/16))%3===0?'#68608055':'#49446255';racePoly([[center(a)+half(a)*off,y(a)],[center(a)+half(a)*(off+.10),y(a)],[center(b)+half(b)*(off+.10),y(b)],[center(b)+half(b)*off,y(b)]],col);}if(Math.floor(z/24)%2===0)for(const lane of [-.34,.34])racePoly([[center(a)+half(a)*lane-2*a,y(a)],[center(a)+half(a)*lane+2*a,y(a)],[center(b)+half(b)*lane+3*b,y(b)],[center(b)+half(b)*lane-3*b,y(b)]],'#bbb0d2');}
const objects=[];for(const a of r.rivals)if(a.z>=r.d-8&&a.z-r.d<900)objects.push({z:a.z-r.d,x:a.x,kind:'driver',driver:a.driver});for(let j=Math.max(1,Math.floor((r.d-12)/42));j<Math.floor(r.d/42)+22;j++)for(const side of [-1,1]){const o=roadside(j,side);objects.push({...o,z:o.z-r.d});}for(const o of r.items)if(!o.taken&&!o.missed&&o.z>=r.d-18&&o.z-r.d<900)objects.push({...o,z:o.z-r.d});objects.sort((a,b)=>b.z-a.z);for(const o of objects){const p=proj(Math.max(0,o.z)),x=center(p)+half(p)*o.x,yy=y(p);ctx.save();ctx.translate(x,yy);ctx.scale(p,p);if(o.kind==='tree'){ctx.drawImage(atlas,512,0,150,205,-75,-205,150,205);}else if(o.kind==='lamp'){ctx.drawImage(raceArt.lamp,-38,-155,76,155);}else if(o.kind==='grave'){ctx.drawImage(raceArt.grave,-38,-74,76,74);}else if(o.kind==='mail'){ctx.drawImage(hudArt.envelope,-28,-52+Math.sin(r.d*.05+o.z)*4,56,42);}else if(o.kind==='oil'){const shape=o.shape||[[-40,-3],[-24,-12],[4,-9],[35,-14],[40,3],[9,9],[-13,5],[-36,8]];racePoly(shape,'#16121e');racePoly(shape.map(([x,y])=>[x*.76,y*.55-2]),'#30263d');ctx.fillStyle='#706282';ctx.fillRect(-15,-6,13,2);}ctx.restore();if(o.kind==='driver')raceKart(x,yy,p*.95,o.driver);}raceKart(288+r.x*112,765,1.0,'player');if(r.bump>.18){for(let i=0;i<7;i++){const angle=i*2.399+r.bump*3;const dist=15+( .48-r.bump)*135;ctx.fillStyle=i%2?'#fff4c4':'#ffb44b';ctx.fillRect(288+r.x*112+Math.cos(angle)*dist,730+Math.sin(angle)*dist,5,5);}}const rank=1+r.rivals.filter(a=>a.z>r.d).length;const mph=Math.round(r.speed/145*120);const sec=Math.max(0,Math.ceil(RACE_TIME_LIMIT-r.t));
if(mode==='raceDone')return;
ctx.save();ctx.textAlign='center';ctx.lineJoin='round';
function plate(x,y,w,h,glow=false){const q=9;ctx.beginPath();ctx.moveTo(x+q,y);ctx.lineTo(x+w-q,y);ctx.lineTo(x+w,y+q);ctx.lineTo(x+w,y+h-q);ctx.lineTo(x+w-q,y+h);ctx.lineTo(x+q,y+h);ctx.lineTo(x,y+h-q);ctx.lineTo(x,y+q);ctx.closePath();ctx.fillStyle='#110d2b';ctx.fill();ctx.strokeStyle='#321b43';ctx.lineWidth=8;ctx.stroke();ctx.strokeStyle=glow?'#ffcc45':'#b87936';ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle='#fff0bd';ctx.lineWidth=1.5;ctx.stroke();}
function txt(t,x,y,size,color='#fff',italic=false){ctx.font=(italic?'italic ':'')+'900 '+size+'px monospace';ctx.strokeStyle='#100b24';ctx.lineWidth=4;ctx.fillStyle=color;ctx.strokeText(t,x,y);ctx.fillText(t,x,y);}
plate(12,19,111,72);txt('POS',67,40,16,'#fff',true);txt(rank+(['st','nd','rd'][rank-1]||'th'),67,77,35,'#ffe47d',true);
ctx.save();ctx.shadowColor='#ffbc29';ctx.shadowBlur=12;plate(137,20,169,70,true);ctx.restore();ctx.drawImage(hudArt.envelope,149,38,49,36);txt(r.mail+'/'+RACE_MAIL_GOAL,250,72,29,'#fff5d0',true);
plate(320,31,116,50);const clock=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');txt(clock,378,64,28,sec<=10?'#ff5555':'#fff');
plate(442,19,120,72);txt('SPEED',502,40,15,'#ffe4a2');txt(String(mph),502,69,35,'#fff',true);txt('MPH',502,84,12,'#fff',true);ctx.restore();fitWrite('STEER  •  HOLD GAS  •  COLLECT 10 LETTERS',288,875,15,340,11,'#fff9eb');if(r.mailPopupT>0){const p=r.mailPopupT/.95;ctx.save();ctx.globalAlpha=Math.min(1,p*1.6);const popupY=680-(1-p)*62;ctx.drawImage(hudArt.envelope,226,popupY-12,30,24);ctx.textAlign='left';ctx.font='900 26px monospace';ctx.lineWidth=5;ctx.strokeStyle='#100b24';ctx.fillStyle='#fff6b0';ctx.strokeText('+1 MAIL',262,popupY+8);ctx.fillText('+1 MAIL',262,popupY+8);ctx.restore();}if(r.ready>0||r.t<.85){ctx.fillStyle='#181321e8';ctx.fillRect(166,315,244,76);for(let i=0;i<3;i++){ctx.fillStyle=r.ready===0?'#53df80':i<4-r.light?'#ff454e':'#48313a';ctx.beginPath();ctx.arc(211+i*77,353,25,0,Math.PI*2);ctx.fill();}ctx.save();ctx.textAlign='center';ctx.font='900 108px monospace';ctx.lineJoin='round';ctx.lineWidth=12;ctx.strokeStyle='#100b24';ctx.fillStyle=r.ready>0?'#fff':'#76ff99';const label=r.ready>0?String(r.light):'GO!';ctx.strokeText(label,288,500);ctx.fillText(label,288,500);ctx.restore();}}


// Level 18: dedicated single-screen boss encounter. All timings are simulation seconds.
let mailBoss=null;
function startMailBoss(carried){activeStage="17";replayEntry=carried;
 panel.classList.remove('race-title','race-finish','race-win','race-lose');canvas.closest('main').classList.remove('race-mode');mazeControls(false);clearInput();
 levelIndex=17;level=levels[17];guardian=null;hazards=[];enemies=[];score=entryScore=carried;health=3;collected=new Set();camera=0;time=0;spawn(false);player.y=645;invulnerable=0;shotDelay=0;setAmmo(12);shootButton.querySelector('small').textContent='∞';shootButton.setAttribute('aria-label','Shoot spirit bolt, unlimited');shootButton.style.setProperty('display','');
 mailBoss={hp:12,state:'warning',t:1.45,clock:0,attack:0,phase:1,x:380,projectiles:[],shots:[],hit:false,flash:0,letter:false,shake:0};
 mode='running';panel.hidden=true;document.querySelector('#dispatch').hidden=true;document.querySelector('#route-menu').hidden=false;musicButton.hidden=false;gamepad.hidden=thumbZone.hidden=false;routeIntro='Defeat the boss · Find 1 letter';routeIntroStart=performance.now();objective.textContent=routeIntro;objective.hidden=false;noticeTime=0;music.play(8);
}
function fireMailBoss(){const b=mailBoss;if(!b||b.hp<=0||shotDelay>0)return;shotDelay=.32;const x=player.x,y=player.y-36;const dx=b.x-24-x,dy=460-y;const d=Math.hypot(dx,dy)||1;b.shots.push({x,y,vx:dx/d*520,vy:dy/d*520,life:1.5});music.shot();}
function bossDamage(){if(invulnerable>0||phase>0||mailBoss.hp<=0)return;health--;music.hit();invulnerable=1.5;if(!health){showResult('Out of hearts','The Undeliverable awaits.','Retry boss',()=>startMailBoss(entryScore));}}
function tickMailBoss(dt){const b=mailBoss,p=player;if(!b)return;time+=dt;b.clock+=dt;shotDelay=Math.max(0,shotDelay-dt);invulnerable=Math.max(0,invulnerable-dt);cooldown=Math.max(0,cooldown-dt);if(phase>0)setPhase(phase-dt);jumpBuffer-=dt;b.flash=Math.max(0,b.flash-dt);b.shake=Math.max(0,b.shake-dt);
 if(b.hp<=0&&b.destruction<6){advanceBossDestruction(b,dt);return;}
 const dir=Number(held.has('right'))-Number(held.has('left'))||stick?.direction||thumb?.direction||0;if(dir)p.facing=Math.sign(dir);p.x=Math.max(30,Math.min(b.hp>0?345:546,p.x+dir*225*dt));if(jumpBuffer>0&&p.grounded){p.vy=-485;p.grounded=false;jumpBuffer=0;}p.vy+=1050*dt;p.y=Math.min(645,p.y+p.vy*dt);if(p.y>=645){p.vy=0;p.grounded=true;}
 if(b.hp<=0){if(b.destruction<6){advanceBossDestruction(b,dt);return;}if(b.letter&&Math.hypot(p.x-288,p.y-36-590)<48){b.letter=false;collected.add(0);score+=100;music.pickup();}if(collected.size&&p.x>485){score+=500;showBossVictory();}return;}
 b.x=380+Math.sin(b.clock*[0,.8,1.35,2.1][b.phase])*[0,18,25,32][b.phase];b.t-=dt;
 if(b.t<=0){if(b.state==='warning'){b.state='attack';b.t=[0,.55,.46,.38][b.phase];b.hit=false;music.raceCrash();b.shake=.30;if(b.attack%3===1){for(let i=0;i<b.phase+2;i++)b.projectiles.push({x:b.x-70,y:455,vx:-170-i*55-b.phase*18,vy:-160-i*35});}else {b.projectiles.push({x:b.x-110,y:625,vx:-260-b.phase*45,vy:0,wave:true});if(b.phase===3)b.projectiles.push({x:b.x-70,y:445,vx:-155,vy:-200});}}else if(b.state==='attack'){b.state='open';b.t=[0,2.1,1.85,1.6][b.phase];}else if(b.state==='open'){b.state='warning';b.attack++;b.t=[0,1.28,1.02,.78][b.phase];}}
 for(const q of b.projectiles){q.x+=q.vx*dt;q.y+=q.vy*dt;if(!q.wave)q.vy+=300*dt;if(Math.abs(q.x-p.x)<30&&Math.abs(q.y-(p.y-25))<32){bossDamage();q.dead=true;}}b.projectiles=b.projectiles.filter(q=>!q.dead&&q.x>-50&&q.y<720);
 for(const q of b.shots){q.x+=q.vx*dt;q.y+=q.vy*dt;q.life-=dt;if(Math.hypot(q.x-(b.x-24),q.y-460)<34){q.life=0;if(b.state==='open'&&!b.hit){b.hit=true;b.hp--;b.phase=b.hp>8?1:b.hp>4?2:3;b.flash=.28;score+=100;music.defeat();if(!b.hp){beginBossDestruction(b);break;}}}}b.shots=b.shots.filter(q=>q.life>0);}
// Final-hit cinematic: simulation-driven, independent of screen size.
function beginBossDestruction(b){
 b.destruction=0;b.letter=false;b.projectiles=[];b.shots=[];b.shake=.3;b.flash=.28;b.fragments=[];b.burst=false;clearInput();objective.hidden=true;
}
function advanceBossDestruction(b,dt){
 const previous=b.destruction;b.destruction=Math.min(6,previous+dt);
 if(!b.burst&&b.destruction>=2.15){b.burst=true;b.shake=.3;music.stop();music.bossExplosion();
  for(let i=0;i<110;i++){const a=Math.random()*Math.PI*2,v=70+Math.random()*350;b.fragments.push({x:b.x+(Math.random()-.5)*190,y:440+(Math.random()-.5)*160,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,rot:Math.random()*6,spin:(Math.random()-.5)*9,kind:i%5,size:7+Math.random()*16});}}
 for(const f of b.fragments){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=165*dt;f.rot+=f.spin*dt;}
 if(previous<3.3&&b.destruction>=3.3)music.finalLetterChime();
 if(b.destruction>=6){b.letter=true;b.fragments=[];clearInput();}
}
function drawBossDestruction(b){
 const t=b.destruction;if(t<2.15)return;
 ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,(5.5-t)/1.3));
 for(const f of b.fragments){ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.rot);const z=f.size;if(f.kind<3){ctx.fillStyle=f.kind===0?'#fff1c4':'#d8b786';ctx.fillRect(-z,-z*.65,z*2,z*1.3);ctx.strokeStyle='#a57646';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-z,-z*.65);ctx.lineTo(0,z*.15);ctx.lineTo(z,-z*.65);ctx.stroke();}else if(f.kind===3){ctx.fillStyle='#b78a52';ctx.fillRect(-z,-z,z*2,z*2);ctx.fillStyle='#f3d9a0';ctx.fillRect(-2,-z,4,z*2);}else{ctx.fillStyle='#ffe392';ctx.shadowColor='#ffc44f';ctx.shadowBlur=10;ctx.fillRect(-3,-3,6,6);}ctx.restore();}ctx.restore();
 if(t<2.55){ctx.save();ctx.globalAlpha=(2.55-t)/.4*.35;ctx.fillStyle='#ffe8aa';ctx.fillRect(0,0,576,892);ctx.restore();}
 if(t>=3.3){const u=Math.min(1,(t-3.3)/2.7);ctx.save();ctx.shadowColor='#ffca54';ctx.shadowBlur=25;envelope(288,240+350*(1-Math.pow(1-u,2)));ctx.restore();}
}
function drawMailBoss(){const b=mailBoss;if(!b)return;ctx.save();ctx.drawImage(realmArt,0,0,576,892);ctx.fillStyle='#10092255';ctx.fillRect(0,0,576,892);if(b.shake>0)ctx.translate(Math.sin(b.clock*95)*5*b.shake/.3,0);texture(0,645,576,55,150,550,113,37);ctx.fillStyle='#aa8fc9';ctx.fillRect(0,645,576,3);ctx.fillStyle='#120b25aa';ctx.fillRect(0,700,576,192);
 if(b.hp>0||(b.destruction<2.15)){const collapse=b.hp<=0?Math.max(0,b.destruction-.28)/1.87:0;const w=390,h=342*(1-.45*collapse),x=b.x-w/2,y=645-h+Math.sin(b.clock*(2+b.phase))*3;const wind=b.state==='warning'?Math.sin(Math.min(1,Math.max(0,1-b.t/1.45))*Math.PI/2):b.state==='attack'?-1:0;const stride=Math.sin(b.clock*(2+b.phase))* .035*b.phase;const img=mailBossArt;
 // Separate clipped regions of the original artwork pivot independently, retaining its exact detail.
 function piece(sx,sy,sw,sh,px,py,rot,dy=0){ctx.save();ctx.translate(x+px*w,y+py*h+dy);ctx.rotate(rot+(b.hp<=0?collapse*(px-.5)*1.1:0));if(b.flash>0||(b.hp<=0&&Math.sin(b.destruction*22)>0)){ctx.shadowColor="#fff1b0";ctx.shadowBlur=20;ctx.filter="brightness(1.65) saturate(.65)";}ctx.drawImage(img,sx*img.width,sy*img.height,sw*img.width,sh*img.height,(sx-px)*w,(sy-py)*h,sw*w,sh*h);ctx.restore();}
 piece(.06,.70,.39,.30,.30,.72,stride,b.attack%3===2&&b.state==='warning'?-13*wind:0);piece(.45,.70,.43,.30,.62,.72,-stride);piece(.21,0,.57,.73,.50,.45,Math.sin(b.clock*2)*.012);piece(0,.30,.30,.43,.25,.34,-wind*.28);piece(.73,.31,.27,.48,.75,.34,wind*.28);if(b.phase===3){ctx.save();ctx.globalAlpha=.7+.2*Math.sin(b.clock*9);ctx.shadowColor='#ff392d';ctx.shadowBlur=15;ctx.fillStyle='#ff5738';for(const [ex,ey] of [[.375,.205],[.445,.173]]){ctx.beginPath();ctx.ellipse(x+ex*w,y+ey*h,5,4,0,0,Math.PI*2);ctx.fill();}ctx.restore();}ctx.save();ctx.globalAlpha=b.state==='open'?.85:.16;ctx.shadowColor='#ffc94b';ctx.shadowBlur=24;ctx.strokeStyle=b.phase===3?'#ff5948':'#ffe8a0';ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x-24,460,23+Math.sin(b.clock*7)*3,0,Math.PI*2);ctx.stroke();ctx.restore();}
 else {if(b.destruction<6)drawBossDestruction(b);else{if(b.letter){ctx.save();ctx.shadowColor='#ffcf65';ctx.shadowBlur=22;envelope(288,590+Math.sin(b.clock*5)*5);ctx.restore();}ctx.drawImage(mailboxArt,490,530,75,115);}}
 for(const q of b.projectiles){if(q.wave){ctx.fillStyle='#d9a2ff';ctx.fillRect(q.x-18,q.y-8,36,16);}else envelope(q.x,q.y);}for(const q of b.shots){ctx.fillStyle='#f1d2ff';ctx.shadowColor='#ad73ff';ctx.shadowBlur=12;ctx.beginPath();ctx.arc(q.x,q.y,7,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;}
 ctx.save();ctx.translate(player.x,player.y-36);ctx.scale(player.facing,1);ctx.globalAlpha=phase>0?.5:invulnerable>0&&Math.sin(time*25)>0?.4:1;ctx.drawImage(ghost,-36,-36,72,72);ctx.restore();ctx.restore();drawPlatformHUD();ctx.save();ctx.fillStyle='#1a1129e8';ctx.strokeStyle='#e4b77c';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(95,106,386,60,10);ctx.fill();ctx.stroke();fitWrite('THE UNDELIVERABLE',288,128,20,350,12,'#ffdf9b');for(let i=0;i<12;i++){ctx.fillStyle=i<b.hp?'#c94a65':'#443047';ctx.fillRect(110+i*30,139,26,13);}ctx.restore();fitWrite(b.hp===0?(b.destruction<6?'THE UNDELIVERABLE FALLS':b.letter?'Recover the last letter!':'Deliver the last letter!'):b.state==='open'?'STRIKE THE WAX SEAL!':b.state==='warning'?['GROUND SLAM — JUMP!','MAIL TOSS — DODGE!','STOMP — JUMP!'][b.attack%3]:'Dodge!',288,220,19,500,12,'#fff0cc');}

const lastShiftArt=new Image();lastShiftArt.src='./assets/last-shift.png';
const lastShiftRock=new Image();lastShiftRock.src='./assets/last-shift-rock.png';
let endingTime=0;
const endingCredits=[['GHOST COURIER','Midnight Dispatch'],['CREATED, DESIGNED & DEVELOPED BY','Angelo R. Dibello'],['AI-assisted development',''],['PRESENTED BY','DIBELLO INTERACTIVE SYSTEMS'],['© 2026 Dibello Interactive Systems','All rights reserved.'],['','Thank you for playing.']];
function startLastShift(){
 if(!progress.finished&&!(playMode==='testing'&&window.__GC_DEV__!==false))return;
 clearInput();music.stop();mode='lastShift';endingTime=0;endingExit=0;menu.hidden=true;skipCredits.hidden=false;panel.hidden=true;thumbZone.hidden=gamepad.hidden=objective.hidden=true;shootButton.hidden=true;musicButton.hidden=true;document.querySelector('#route-menu').hidden=true;
 canvas.closest('main').classList.remove('race-mode');panel.classList.remove('race-title','race-finish','race-win','race-lose','campaign-victory');
 music.play(9);status.value='Ghost Courier: Midnight Dispatch. Closing credits.';
}
function drawLastShift(){
 const t=endingTime, sx=368/603, sy=892/1390;
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.fillStyle='#110c21';ctx.fillRect(0,0,576,892);
 ctx.drawImage(lastShiftArt,0,0,368,892);
 const f=(Math.sin(t*1.6)*.5+.5)*8, a=Math.floor(f), b=Math.min(8,a+1);
 ctx.drawImage(lastShiftRock,a*378,0,378,415,12*sx,755*sy,378*sx,415*sy);
 ctx.globalAlpha=f-a;ctx.drawImage(lastShiftRock,b*378,0,378,415,12*sx,755*sy,378*sx,415*sy);ctx.globalAlpha=1;
 // Steam curls upward from the moving mug, and fades naturally.
 const lean=Math.sin(t*1.6)*.026;const cupX=(271+lean*225)*sx,cupY=909*sy;
 for(let i=0;i<3;i++){let q=(t*.47+i/3)%1;ctx.globalAlpha=Math.sin(q*Math.PI)*.42;ctx.strokeStyle='#e7d9f1';ctx.lineWidth=2.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cupX+Math.sin(t*2+i)*2,cupY-55*q);ctx.bezierCurveTo(cupX-10+Math.sin(t+i)*5,cupY-55*q-8,cupX+10,cupY-55*q-15,cupX+Math.sin(t*1.9+i)*8,cupY-55*q-23);ctx.stroke();}ctx.globalAlpha=1;
 // Moving firelight and small flame tongues within the existing hearth.
 const fx=524*sx,fy=948*sy;let glow=ctx.createRadialGradient(fx,fy,4,fx,fy,95);glow.addColorStop(0,`rgba(255,164,55,${.13+.055*Math.sin(t*9)+.025*Math.sin(t*17)})`);glow.addColorStop(1,'rgba(255,136,40,0)');ctx.fillStyle=glow;ctx.fillRect(fx-95,fy-95,190,190);
 for(let i=0;i<5;i++){let x=(492+i*13)*sx,y=975*sy,h=11+9*(.5+.5*Math.sin(t*8+i*2.1));ctx.globalAlpha=.25+.12*Math.sin(t*10+i);ctx.fillStyle=i%2?'#ffe394':'#ffad38';ctx.beginPath();ctx.moveTo(x-4,y);ctx.quadraticCurveTo(x-7,y-h*.55,x+Math.sin(t*6+i)*5,y-h);ctx.quadraticCurveTo(x+8,y-h*.4,x+4,y);ctx.fill();}ctx.globalAlpha=1;
 const g=ctx.createLinearGradient(355,0,576,0);g.addColorStop(0,'#171026');g.addColorStop(.5,'#110b20');g.addColorStop(1,'#211232');ctx.fillStyle=g;ctx.fillRect(368,0,208,892);ctx.strokeStyle='#ae824d';ctx.lineWidth=1.6;ctx.strokeRect(375,18,193,856);ctx.strokeStyle='#6b466a';ctx.strokeRect(379,22,185,848);
 ctx.textAlign='center';ctx.fillStyle='#f9db9a';ctx.font='bold 24px Georgia';ctx.fillText('GHOST',472,65);ctx.fillText('COURIER',472,91);ctx.font='italic 17px Georgia';ctx.fillText('MIDNIGHT DISPATCH',472,124,176);ctx.strokeStyle='#b68a55';ctx.beginPath();ctx.moveTo(395,144);ctx.lineTo(549,144);ctx.stroke();
 ctx.save();ctx.beginPath();ctx.rect(380,158,184,658);ctx.clip();
 const scroll=Math.max(0,t-1)*26;endingCredits.forEach(([role,name],i)=>{const y=810+i*120-scroll;ctx.fillStyle='#e4bd77';ctx.font='bold 12px Georgia';if(role.length>32){const split=role.lastIndexOf(' ',Math.floor(role.length/2));ctx.fillText(role.slice(0,split),472,y-12,176);ctx.fillText(role.slice(split+1),472,y+3,176);}else ctx.fillText(role,472,y,176);ctx.fillStyle='#fff3db';ctx.font='18px Georgia';if(name==='DIBELLO INTERACTIVE SYSTEMS'){ctx.fillText('DIBELLO INTERACTIVE',472,y+30,176);ctx.fillText('SYSTEMS',472,y+53);}else ctx.fillText(name,472,y+30,176);});ctx.restore();
 const fade=ctx.createLinearGradient(0,158,0,816);fade.addColorStop(0,'#160e26');fade.addColorStop(.10,'#160e2600');fade.addColorStop(.90,'#160e2600');fade.addColorStop(1,'#160e26');ctx.fillStyle=fade;ctx.fillRect(380,158,184,658);
 ctx.font='12px Georgia';ctx.fillStyle='#cdb6dc';ctx.fillText('MIDNIGHT DISPATCH',472,850,174);
 if(endingExit){ctx.globalAlpha=Math.min(1,endingExit/.45);ctx.fillStyle='#100b20';ctx.fillRect(0,0,576,892);ctx.globalAlpha=1;}
 if(t<1.2){ctx.globalAlpha=1-t/1.2;ctx.fillStyle='#100b20';ctx.fillRect(0,0,576,892);ctx.globalAlpha=1;}
 ctx.restore();
}
function finishLastShift(){if(mode!=='lastShift')return;mode='lastShiftEnd';skipCredits.hidden=true;status.value='The End. Thank you for playing.';panel.hidden=false;document.querySelector('#dispatch').hidden=true;heading.textContent='THE END';instructions.textContent='Every letter has found its home. Until the next midnight…';start.textContent='BACK TO DISPATCH';start.onclick=openDispatch;}
function draw() {
  if(mode==='lastShift'||mode==='lastShiftEnd'){drawLastShift();if(mode==='lastShiftEnd'){ctx.fillStyle='#100b2055';ctx.fillRect(0,0,576,892);}return;}
  if(levelIndex===17 && (mode==='running'||mode==='done')){drawMailBoss();return;}
  if (mode === 'raceIntro') {
    ctx.fillStyle='#171348';ctx.fillRect(0,0,576,892);
    ctx.imageSmoothingEnabled=false;ctx.drawImage(raceArt.sky,-40,0,656,365);
    const g=ctx.createLinearGradient(0,280,0,892);g.addColorStop(0,'#21184800');g.addColorStop(.35,'#241c55');g.addColorStop(1,'#100b26');ctx.fillStyle=g;ctx.fillRect(0,280,576,612);
    for(let i=0;i<18;i++){const y=380+i*30;ctx.fillStyle=i%2?'#62518722':'#a68ce514';ctx.fillRect(0,y,576,12);}
    const roster=['pumpkin','raven','gargoyle','bone','vampire','frankenstein','mummy'];roster.forEach((name,i)=>{const img=raceArt[name],w=77,h=w*img.naturalHeight/img.naturalWidth;ctx.drawImage(img,24+i*75,522-h,w,h);});
    const hero=raceArt.player,w=228,h=w*hero.naturalHeight/hero.naturalWidth;ctx.drawImage(hero,174,678-h,w,h);
    return;
  }

 if(mode==='racePortal'){drawMazeIntro();return;}
 if(mode==='race'||mode==='raceDone'){drawRace();return;}
 if(mode==='pang'||mode==='pangDone'){drawPang();return;}
 if(mode==='pangIntro'||mode==='pangReturn'){drawMazeIntro();return;}
 if(mode==='invasionIntro'||mode==='invasionReturn'){drawMazeIntro();return;}
 if(mode==='invasion'||mode==='invasionDone'){drawInvasion();return;}
  if(mode==='mazeIntro'||mode==='mazeReturn'||mode==='wallIntro'||mode==='wallReturn'){drawMazeIntro();return;}
  if(mode==='wall'||mode==='wallDone'){drawWall();return;}
  if(mode==='maze'||mode==='mazeDone'){drawMaze();return;}
  if (mode === 'title') {
    const mt=performance.now()/1000;ctx.drawImage(railwayArt,0,0,576,892);
    const shade=ctx.createLinearGradient(0,0,0,892);shade.addColorStop(0,'#100b2566');shade.addColorStop(.4,'#1b103433');shade.addColorStop(1,'#100b22dd');ctx.fillStyle=shade;ctx.fillRect(0,0,576,892);
    ctx.save();for(let i=0;i<24;i++){const x=(i*137+mt*(3+i%4))%576,y=155+(i*67)%390;ctx.globalAlpha=.15+.2*(.5+.5*Math.sin(mt*1.3+i));ctx.fillStyle=i%3?'#cbb6ff':'#ffe1a0';ctx.beginPath();ctx.arc(x,y,1.3+i%3,0,Math.PI*2);ctx.fill();}ctx.restore();drawGhost(288,355,performance.now());
    return;
  }
  // Use the selected painting as scenery. The original stone and shingle textures form the playable surfaces.
  const { wall, mail } = level;
  const platforms=routePlatforms();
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
    const artForLevel = levelIndex === 16 ? realmArt : levelIndex === 15 ? railwayArt : levelIndex < 3 ? routeArt : (levelIndex < 6 ? newWorldArt : levelIndex < 9 ? chapterThreeArt : levelIndex < 12 ? chapterFourArt : chapterFiveArt);
    const panelIndex = levelIndex < 3 ? levelIndex : (levelIndex < 6 ? levelIndex - 3 : levelIndex - 6);
    const panelWidth = artForLevel.naturalWidth / (levelIndex>=15?1:3);
    const sourceX = (levelIndex>=15?0:panelIndex % 3) * panelWidth + 5;
    ctx.drawImage(artForLevel,sourceX,0,panelWidth-10,artForLevel.naturalHeight,0,-85,W,977);
    ctx.restore();
  }
  ctx.fillStyle=levelIndex>=6?'#100c2520':'#100c253f';ctx.fillRect(0,-85,W,977);
  ctx.save();
  ctx.translate(-camera,0);
  for (const s of platforms) {
    if (s.end < camera || s.x > camera + viewWidth) continue;
    if(s.type==='carriage'){drawRailCar(s.x,s.y,s.end-s.x);continue;}
    if (s.type==='roof') texture(s.x,s.y,s.end-s.x,32,478,302,61,25);
    else texture(s.x,s.y,s.end-s.x,s.type==='street'?37:25,150,550,113,37);
    if(levelIndex>=12){const shade=['#285a6266','#916b3960','#62418b70','#38555b65','#654ca480'][levelIndex-12];ctx.fillStyle=shade;ctx.fillRect(s.x,s.y,s.end-s.x,s.type==='street'?37:s.type==='roof'?32:25);}
    ctx.fillStyle=levelIndex>=12?['#739fa5','#b69a64','#b19bde','#c7ad86','#b9a4e9'][levelIndex-12]:s.type==='roof'?'#a88fad':'#d7b39a';
    ctx.fillRect(s.x,s.y,s.end-s.x,2);
    if(s.vanishing){ctx.save();ctx.strokeStyle='#c4a9df';ctx.globalAlpha=lateClock%4>2.3?.35+.3*Math.sin(time*20):.8;ctx.strokeRect(s.x+2,s.y+2,s.end-s.x-4,23);ctx.restore();}
    if(s.moving){
      ctx.save();ctx.shadowColor='#9bb9ff';ctx.shadowBlur=8;
      ctx.strokeStyle='#b3b5d4';ctx.lineWidth=1.5;
      ctx.strokeRect(s.x+2,s.y+2,s.end-s.x-4,27);
      ctx.fillStyle='#c2d6ff';
      for(const x of [s.x+7,s.end-7]){ctx.beginPath();ctx.arc(x,s.y+15,2.5,0,Math.PI*2);ctx.fill();}
      ctx.restore();
    }
  }
  if(levelIndex===15)drawRailwayTrains();
  if(fragile?.falling&&fragile.down>0){const t=2.1-fragile.down;const y=fragile.y+650*t*t;ctx.save();ctx.globalAlpha=Math.max(0,1-t/1.1);texture(fragile.x,y,fragile.end-fragile.x,32,478,302,61,25);ctx.fillStyle='#285a6266';ctx.fillRect(fragile.x,y,fragile.end-fragile.x,32);ctx.restore();}
  if(fragile&&fragile.down<=0){ctx.save();ctx.strokeStyle='#31243a';ctx.lineWidth=2;for(let x=fragile.x+8;x<fragile.end;x+=12){ctx.beginPath();ctx.moveTo(x,fragile.y);ctx.lineTo(x-3,fragile.y+9);ctx.lineTo(x+4,fragile.y+20);ctx.stroke();}ctx.restore();}
  for(const p of latePlatforms){if(p.vanishing&&!p.active){ctx.save();ctx.strokeStyle='#9f8abf66';ctx.setLineDash([4,5]);ctx.strokeRect(p.x,p.y,p.end-p.x,25);ctx.restore();}}
  for(const h of hazards){if(h.kind==='gargoyle'&&h.state!=='attack'){ctx.save();ctx.globalAlpha=h.state==='cool'?.55:1;drawGargoyle(h.x-31,h.y-64,62,64,h.state==='warning'?Math.sin(time*14)*.5:0);ctx.restore();}if(h.kind==='chandelier'&&h.state!=='attack'){ctx.drawImage(chandelierArt,h.x-27,h.y-199,54,55);}if(h.state!=='warning'&&h.state!=='attack')continue;ctx.save();if(h.state==='warning'){ctx.globalAlpha=.55+.35*Math.sin(time*17);ctx.strokeStyle=h.kind==='lightning'?'#a6dfff':'#e3ab72';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(h.x,h.y-2,26,5,0,0,Math.PI*2);ctx.stroke();if(h.kind==='lightning'){ctx.fillStyle='#8cbaff25';ctx.fillRect(h.x-12,90,24,h.y-90);}if(h.kind==='masonry'){ctx.fillStyle='#c2c8b4';for(let k=0;k<7;k++){const d=(time*65+k*31)%160;ctx.fillRect(h.x+Math.sin(k*7)*19,h.y-260+d,3,4);}}}else{const a=hazardPosition(h);if(h.kind==='chandelier'){ctx.drawImage(chandelierArt,a.x-27,a.y-32,54,55);}else if(h.kind==='gargoyle'){drawGargoyle(a.x-34,a.y-35,68,65,Math.sin(time*20));}else if(h.kind==='lightning'){ctx.shadowColor='#819dff';ctx.shadowBlur=18;for(const w of [13,6,2]){ctx.strokeStyle=w===13?'#777dff66':w===6?'#a7caff':'#ffffff';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(h.x,90);for(let y=110;y<h.y;y+=20)ctx.lineTo(h.x+Math.sin(y*2.13+Math.floor(time*18))*12,y);ctx.lineTo(h.x,h.y);ctx.stroke();}}else if(h.kind==='masonry'){ctx.translate(a.x,a.y);ctx.rotate((.65-h.t)*2);texture(-22,-19,44,38,150,550,113,37);ctx.fillStyle='#658b9133';ctx.fillRect(-22,-19,44,38);}else if(h.kind==='fall'){ctx.translate(a.x,a.y);if(h.sky){ctx.save();for(let k=0;k<6;k++){ctx.globalAlpha=.45-k*.06;ctx.fillStyle='#bfc9ba';ctx.fillRect(Math.sin(k*7+time*4)*15,-24-k*8,3,4);}ctx.restore();ctx.rotate(.2*Math.sin(time*7));ctx.shadowColor='#101c22';ctx.shadowBlur=6;ctx.fillStyle='#687b7c';ctx.strokeStyle='#26373d';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-20,-14);ctx.lineTo(14,-17);ctx.lineTo(23,-7);ctx.lineTo(18,15);ctx.lineTo(-16,17);ctx.lineTo(-23,5);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle='#b6c7be';ctx.beginPath();ctx.moveTo(-19,-13);ctx.lineTo(13,-16);ctx.lineTo(20,-7);ctx.lineTo(-13,-4);ctx.closePath();ctx.fill();ctx.fillStyle='#45575b';ctx.beginPath();ctx.moveTo(20,-7);ctx.lineTo(17,14);ctx.lineTo(-15,16);ctx.lineTo(-13,9);ctx.closePath();ctx.fill();ctx.strokeStyle='#293c40';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-5,-13);ctx.lineTo(-1,-4);ctx.lineTo(-8,3);ctx.lineTo(1,11);ctx.stroke();}else{ctx.rotate(.45);texture(-24,-8,48,16,150,550,113,37);}}else if(h.kind==='swoop'){const f=enemyFrames.bat[Number(Math.sin(time*16)>0)];ctx.drawImage(enemyArt,...f.source,a.x-38,a.y-19,76,38);}else{ctx.translate(a.x,a.y);ctx.shadowColor='#9ca8dd';ctx.shadowBlur=7;ctx.drawImage(skullArt,-20,-21,40,40);}}ctx.restore();}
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
  if (runOrb && !orbTaken) {
    ctx.beginPath();
    ctx.arc(runOrb.x, runOrb.y + Math.sin(time * 5) * 5, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const bolt of bolts) {
    ctx.beginPath();
    ctx.ellipse(bolt.x, bolt.y, 13, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  if(runHeart&&!heartTaken){
    ctx.save();ctx.shadowColor='#ff727c';ctx.shadowBlur=7;
    ctx.drawImage(hudArt.heart,runHeart.x-10,runHeart.y-11+Math.sin(time*5)*3,20,22);
    ctx.restore();
  }
  if(guardian&&guardian.hp>0){const g=guardian;ctx.save();ctx.shadowColor=g.state==='open'?'#a4e8ff':'#b886fa';ctx.shadowBlur=14;ctx.translate(g.position,g.y);ctx.scale(player.x<g.position?1:-1,1);drawGargoyle(-52,-51,104,102,g.state==='open'||g.state==='idle'?0:Math.sin(g.clock*(18+(3-g.hp)*5))*(g.state==='attack'?.65:1));ctx.restore();write(g.state==='open'?'STRIKE NOW':g.state==='warning'?'!':'GUARDIAN',g.position,g.y-65,16);for(let i=0;i<3;i++){ctx.globalAlpha=i<g.hp?1:.25;ctx.drawImage(hudArt.heart,g.position-30+i*20,g.y-92,18,19);}ctx.globalAlpha=1;for(const q of g.shots){ctx.save();ctx.shadowColor='#bf86ff';ctx.shadowBlur=12;ctx.fillStyle='#d8afff';ctx.beginPath();ctx.arc(q.x,q.y,8,0,Math.PI*2);ctx.fill();ctx.restore();}}
  enemies.forEach(enemy => { if (!enemy.defeated) drawEnemy(enemy); });
  mail.forEach((letter,i)=>{if(!collected.has(i))envelope(letter.x,letter.y+Math.sin(time*4+i)*5);});
  ctx.drawImage(mailboxArt,level.mailbox-38,374,75,115);
  write('MAILBOX',level.mailbox,353,18);
  if (levelIndex === 0 && time < batHintUntil && player.x < 660 && !enemies[0].defeated) write('Jump onto the bat',465,366,19);
  else if (levelIndex === 0 && player.x >= 660) batHintUntil = 0;
  ctx.save();
  drawSpectralTrail(1);
  ctx.translate(player.x,player.y-36);
  ctx.scale(player.facing,1);
  ctx.globalAlpha=phase>0?.48:invulnerable>0&&Math.sin(time*27)>0?.35:1;
  ctx.drawImage(ghost,-36,-36,72,72);
  ctx.restore();
  ctx.restore();
  ctx.restore();
  drawPlatformHUD();
  if (noticeTime > 0) write(notice, W / 2, 155, 24);
}

function animate(now) {
  const dt=Math.min(.025,last?(now-last)/1000:0);
  last=now;
  if(mode==='lastShift'){if(endingExit){endingExit+=dt;if(endingExit>=.45)openDispatch();}else{endingTime+=dt;if(endingTime>=62)finishLastShift();}}
  else if(mode==='running') tick(dt);
  else if(mode==='maze') tickMaze(dt);
  else if(mode==='wall') tickWall(dt);
  else if(mode==='invasion')tickInvasion(dt);
  else if(mode==='pang')tickPang(dt);
 else if(mode==='race')tickRace(dt);
  else if(mode==='racePortal'){portalTime+=dt;if(portalTime>=2.4){mazeIntroControls(false);showRaceIntro(score);}}
  else if(mode==='pangIntro'){portalTime+=dt;if(portalTime>=5.2){mode='pang';mazeIntroControls(false);invasionControls(true);music.play(6);}}
  else if(mode==='pangReturn'){portalTime+=dt;if(portalTime>=4.2){testing=false;if(playMode==='campaign')resumeCampaign();else startRun(12,score);}}
  else if(mode==='invasionIntro'){portalTime+=dt;if(portalTime>=5.2){mode='invasion';mazeIntroControls(false);invasionControls(true);music.play(6);}}
  else if(mode==='invasionReturn'){portalTime+=dt;if(portalTime>=4.2){testing=false;if(playMode==='campaign')resumeCampaign();else startRun(9,score);}} 
  else if(mode==='wallIntro'){portalTime+=dt;if(portalTime>=9.4){mode='wall';mazeIntroControls(false);music.play(5);}}
  else if(mode==='wallReturn'){portalTime+=dt;if(portalTime>=4.2){testing=false;if(playMode==='campaign')resumeCampaign();else startRun(6,score);}}
  else if(mode==='mazeIntro'){portalTime+=dt;if(portalTime>=5.2){mode='maze';mazeIntroControls(false);gamepad.hidden=false;music.play(3);}}
  else if(mode==='mazeReturn'){portalTime+=dt;if(portalTime>=4.2){testing=false;if(playMode==='campaign')resumeCampaign();else startRun(3,score);}}
  if(mode==='invasion'||mode==='pang'||mode==='race'){
    const direction=stick?.direction||Number(held.has('right'))-Number(held.has('left'));
    joystick.style.setProperty('--arcade-tilt',(25*direction)+'deg');
  }
  if(mode==='running') updateSpectralTrail(player.x,player.y-36,dt,1);
  else if(mode==='pang')updateSpectralTrail(pang.x,pangFloatY(),dt,.8);
  else if(mode==='maze'){const [x,y]=mazePos(maze.p);updateSpectralTrail(mazeLeft+(x+.5)*mazeCell,mazeTop+(y+.5)*mazeCell,dt,.72);}
  else if(mode!=='done'&&mode!=='mazeDone')resetSpectralTrail();
  draw();
  updateObjective(now);
  requestAnimationFrame(animate);
}

start.disabled=true;
const routes = document.querySelector('#routes');
levels.forEach((route, index) => routes.add(new Option((index + 1) + ' · ' + route.name, index)));
routes.add(new Option('Special stage · The Phantom Maze (Testing)', 'maze'));
routes.add(new Option('Special stage · The Cursed Wall (Testing)', 'wall'));
routes.add(new Option('Special stage · Phantom Invasion (Testing)','invasion'));
routes.add(new Option('Special stage · The Haunted Bubbles (Testing)','pang'));
routes.add(new Option('Special stage · Dead Fast Delivery (Testing)','race'));
routes.add(new Option('Test Boss Destruction (Skip Fight)','boss-destruction'));
routes.add(new Option('Test The Last Shift (Closing Credits)','last-shift'));
let testing = false;
// Stage-boundary campaign saves. Replays and developer tests cannot overwrite the campaign.
const stageOrder=['0','1','2','maze','3','4','5','wall','6','7','8','invasion','9','10','11','pang','12','13','14','race','15','16','17'];
const specialNames={maze:'The Phantom Maze',wall:'The Cursed Wall',invasion:'Phantom Invasion',pang:'The Haunted Bubbles',race:'Dead Fast Delivery'};
const freshSave=()=>({version:1,started:false,next:0,score:0,completed:[],best:{},finished:false,music:true,effects:true,muted:false});
function validateSave(v){const d=freshSave();if(!v||v.version!==1)return d;d.started=v.started===true;d.next=Number.isInteger(v.next)?Math.max(0,Math.min(22,v.next)):0;d.score=Number.isFinite(v.score)?Math.max(0,v.score):0;d.completed=Array.isArray(v.completed)?[...new Set(v.completed.filter(k=>stageOrder.includes(k)))]:[];d.finished=v.finished===true&&d.completed.includes('17');for(const k of stageOrder)if(Number.isFinite(v.best?.[k]))d.best[k]=Math.max(0,v.best[k]);d.music=v.music!==false;d.effects=v.effects!==false;d.muted=v.muted===true;return d;}
function loadProgress(){try{if(window.__GC_SAVE__)return validateSave(window.__GC_SAVE__);return validateSave(JSON.parse(localStorage.getItem('ghost-courier-save-v1')));}catch{return freshSave();}}
let progress=loadProgress(),playMode='none',activeStage='0',replayEntry=0;
const menu=document.querySelector('#production-menu'),skipCredits=document.querySelector('#credits-skip');
function persistProgress(){try{localStorage.setItem('ghost-courier-save-v1',JSON.stringify(progress));}catch{}try{window.ReactNativeWebView?.postMessage(JSON.stringify({type:'saveProgress',value:progress}));}catch{}}
function applyAudioPreferences(){if(typeof music.setPreferences==='function')music.setPreferences(progress.music,progress.effects,progress.muted);musicButton.setAttribute('aria-pressed',String(progress.muted));musicButton.setAttribute('aria-label',progress.muted?'Sound off':'Sound on');}
function recordStage(key){if(playMode!=='campaign'&&playMode!=='replay')return;const pos=stageOrder.indexOf(key);if(pos<0)return;const earned=Math.max(0,score-replayEntry);progress.best[key]=Math.max(progress.best[key]||0,earned);if(playMode==='campaign'&&pos===progress.next){if(!progress.completed.includes(key))progress.completed.push(key);progress.score=score;progress.started=true;progress.finished=pos===22;progress.next=Math.min(22,pos+1);}persistProgress();}
function stageName(key){return specialNames[key]||('Level '+(Number(key)+1)+' · '+levels[Number(key)].name);}
function launchStage(key,kind,carried=0){playMode=kind;testing=kind==='testing';activeStage=key;replayEntry=carried;menu.hidden=true;skipCredits.hidden=true;panel.hidden=true;document.querySelector('#dispatch').hidden=true;const f={maze:startMaze,wall:startWall,invasion:startInvasion,pang:startPang,race:startRacePortal}[key];if(f)f(carried);else startRun(Number(key),carried);}
function resumeCampaign(){if(!progress.started||progress.finished)return;launchStage(stageOrder[progress.next],'campaign',progress.score);}
function beginNewGame(){const {music:musicOn,effects,muted}=progress;progress={...freshSave(),started:true,music:musicOn,effects,muted};persistProgress();resumeCampaign();}
function refreshMenu(){document.querySelector('#menu-credits').hidden=!progress.finished;document.querySelector('#menu-progress').textContent=progress.finished?'All 23 stages completed · Score '+progress.score.toLocaleString():progress.started?'Next: '+stageName(stageOrder[progress.next])+' · '+progress.completed.length+'/23 complete':'A midnight adventure awaits';document.querySelector('#menu-testing').hidden=window.__GC_DEV__===false;}
function showMenuHome(){menu.classList.add('menu-home-screen');document.querySelector('#menu-home').hidden=false;document.querySelector('#menu-detail').hidden=true;refreshMenu();}
function showMenuDetail(title,text,action,label='CONFIRM'){menu.classList.remove('menu-home-screen');document.querySelector('#menu-home').hidden=true;document.querySelector('#menu-detail').hidden=false;document.querySelector('#menu-detail-title').textContent=title;document.querySelector('#menu-detail-text').textContent=text;for(const id of ['#menu-choice','#menu-music','#menu-effects','#menu-reset','#menu-new'])document.querySelector(id).hidden=true;const btn=document.querySelector('#menu-confirm');btn.hidden=false;btn.disabled=false;btn.textContent=label;btn.onclick=action;}
function returnToReplayPicker(){const arcade=Boolean(specialNames[activeStage]);openDispatch();showStagePicker(arcade);}
function showStagePicker(arcade){showMenuDetail(arcade?'ARCADE ROOM':'LEVEL SELECT','Complete stages in The Midnight Journey to unlock replay.',()=>{},'PLAY');const select=document.querySelector('#menu-choice');select.replaceChildren();select.hidden=false;const keys=stageOrder.filter(k=>Boolean(specialNames[k])===arcade);let available=0;for(const key of keys){const unlocked=progress.completed.includes(key);const option=new Option(stageName(key)+(unlocked?(progress.best[key]?' · Best '+progress.best[key]:''):' · Locked'),key);option.disabled=!unlocked;select.add(option);if(unlocked)available++;}const first=Array.from(select.options).find(o=>!o.disabled);if(first)select.value=first.value;document.querySelector('#menu-confirm').disabled=!available;document.querySelector('#menu-confirm').onclick=()=>{const key=select.value;if(keys.includes(key)&&progress.completed.includes(key))launchStage(key,'replay',0);};}
function showJourney(){showMenuDetail('THE MIDNIGHT JOURNEY',progress.finished?'Your journey is complete.':progress.started?'Next: '+stageName(stageOrder[progress.next]):'Begin your midnight adventure.',resumeCampaign,'CONTINUE JOURNEY');document.querySelector('#menu-confirm').hidden=!progress.started||progress.finished;const n=document.querySelector('#menu-new');n.hidden=false;n.onclick=()=>progress.started?showMenuDetail('NEW JOURNEY?','Starting again replaces campaign progress and unlocked stages.',beginNewGame,'START NEW JOURNEY'):beginNewGame();}
function showSettings(){showMenuDetail('SETTINGS','Audio preferences are saved automatically.',()=>{});document.querySelector('#menu-confirm').hidden=true;const m=document.querySelector('#menu-music'),e=document.querySelector('#menu-effects'),r=document.querySelector('#menu-reset');m.hidden=e.hidden=r.hidden=false;m.textContent='MUSIC: '+(progress.music?'ON':'OFF');e.textContent='SOUND EFFECTS: '+(progress.effects?'ON':'OFF');m.onclick=()=>{progress.music=!progress.music;progress.muted=false;persistProgress();applyAudioPreferences();showSettings();};e.onclick=()=>{progress.effects=!progress.effects;progress.muted=false;persistProgress();applyAudioPreferences();showSettings();};r.onclick=()=>showMenuDetail('RESET PROGRESS?','This erases saved campaign progress and high scores.',()=>{const {music:musicOn,effects,muted}=progress;progress={...freshSave(),music:musicOn,effects,muted};persistProgress();showMenuHome();},'RESET');}
document.querySelector('#menu-journey').onclick=showJourney;
document.querySelector('#menu-levels').onclick=()=>showStagePicker(false);document.querySelector('#menu-arcade').onclick=()=>showStagePicker(true);document.querySelector('#menu-credits').onclick=()=>{if(!progress.finished)return;playMode='none';startLastShift();};document.querySelector('#menu-settings').onclick=showSettings;document.querySelector('#menu-back').onclick=showMenuHome;
document.querySelector('#menu-testing').onclick=()=>{if(window.__GC_DEV__===false)return;menu.hidden=true;panel.hidden=false;document.querySelector('#dispatch').hidden=false;heading.textContent='Midnight Dispatch';instructions.textContent='Developer testing only';start.textContent='BACK TO MENU';start.onclick=openDispatch;};
let endingExit=0;
skipCredits.onclick=()=>{if(mode!=='lastShift'||endingExit)return;endingExit=.001;skipCredits.hidden=true;if(typeof music.fadeOut==='function')music.fadeOut(.45);};

function startRacePortal(carried=0){activeStage='race';replayEntry=carried;resetRaceControls();mazeControls(false);clearInput();score=carried;setPhase(0);mode='racePortal';portalTime=0;mazeIntroControls(true);panel.hidden=true;objective.hidden=true;thumbZone.hidden=gamepad.hidden=true;document.querySelector('#dispatch').hidden=true;music.stop();music.portal();status.value='Beyond the veil… Dead Fast Delivery.';}
function showRaceIntro(carried=0){activeStage="race";replayEntry=carried;
 resetRaceControls(); mazeControls(false); mode='raceIntro'; score=carried; setPhase(0); music.stop(); clearInput();
 canvas.closest('main').classList.add('race-mode');panel.classList.remove('race-finish','race-win','race-lose');panel.classList.add('race-title');panel.hidden=false;
 document.querySelector('#dispatch').hidden=true; thumbZone.hidden=gamepad.hidden=musicButton.hidden=document.querySelector('#route-menu').hidden=true;objective.hidden=true;
 document.querySelector('.race-kicker').textContent='MIDNIGHT MAIL RUN';heading.textContent='Dead Fast Delivery';
 instructions.textContent='10 letters · 35 seconds · 8 racers. Hold GAS and steer. Avoid oil and roadside trees.';
 start.textContent='START RACE';start.onclick=()=>startRace(carried);
}
function showBossVictory(){
 recordStage('17');showRaceFinish(true);
 if(playMode==='replay'){heading.textContent='Final Delivery Complete';instructions.textContent='Final letter delivered · Score '+score.toLocaleString();start.textContent='BACK TO SELECTION';start.onclick=returnToReplayPicker;music.finalVictory();return;}
 panel.classList.add('campaign-victory');
 heading.textContent='Final Delivery Complete';
 instructions.textContent='23 stages completed · Final letter delivered · Score '+score.toLocaleString()+' · Every letter has found its home.';
 music.finalVictory();
 start.textContent='THE LAST SHIFT';start.onclick=startLastShift;
 objective.hidden=true;musicButton.hidden=true;document.querySelector('#route-menu').hidden=true;shootButton.hidden=true;
 status.value='The Undeliverable defeated. All routes completed.';
}
function showRaceFinish(won=true) {
  mode='done';
  setPhase(0);
  music.stop();
  const kicker=document.querySelector('.race-kicker'); if(kicker) kicker.textContent=won?'VICTORY!':'DELIVERY MISSED';
  panel.classList.remove('race-win','race-lose','campaign-victory');
  panel.classList.add('race-title','race-finish', won ? 'race-win' : 'race-lose');
  heading.textContent=won?'Special Delivery Complete':'Dead Fast Delivery';
  if(won && typeof panel.appendChild==='function' && typeof document.createElement==='function'){
    let confetti=panel.querySelector('.race-confetti');
    if(!confetti){confetti=document.createElement('div');confetti.className='race-confetti';confetti.setAttribute('aria-hidden','true');panel.appendChild(confetti);}
    confetti.replaceChildren();
    const colors=['#ffe074','#fff5c8','#bd83ff','#7844d8','#f7b74c','#ed9ae7'];
    for(let i=0;i<64;i++){
      const piece=document.createElement('i'), a=Math.PI*2*i/64, r=90+Math.random()*200;
      piece.style.setProperty('--x',Math.cos(a)*r+'px');
      piece.style.setProperty('--y',(Math.sin(a)*r-120)+'px');
      piece.style.setProperty('--endx',Math.cos(a)*r*1.35+'px');
      piece.style.setProperty('--rot',(Math.random()*720-360)+'deg');
      piece.style.setProperty('--c',colors[i%colors.length]);
      piece.style.setProperty('--delay',(i%8)*.035+'s');
      confetti.appendChild(piece);
    }
  }

  instructions.textContent=won?('All 10 letters recovered · +500 BONUS · Final score ' + score.toLocaleString()):('TIME EXPIRED · '+race.mail+' / '+RACE_MAIL_GOAL+' letters recovered');
  start.textContent=won?(!testing&&playMode!=='replay'&&levels.length>15?'CONTINUE':'BACK TO DISPATCH'):'TRY AGAIN';
  start.onclick=won?()=>{if(playMode==='replay')returnToReplayPicker();else if(playMode==='campaign')resumeCampaign();else if(!testing&&levels.length>15)startRun(15,score);else openDispatch();}:()=>startRace(race.entry);
  thumbZone.hidden = gamepad.hidden = true;
  clearInput();
  panel.hidden = false;
  start.focus({preventScroll:true});
  status.value = won?'Special delivery complete':'Delivery missed';
}
function openDispatch() {
  panel.classList.remove('race-title','race-finish','race-win','race-lose','campaign-victory');canvas.closest('main').classList.remove('race-mode');
  if(mode==='race'||mode==='raceDone')resetRaceControls();
  mode='title';playMode='none';testing=false;endingExit=0;skipCredits.hidden=true;
  mazeControls(false);setPhase(0);music.play(10);clearInput();
  panel.hidden=true;document.querySelector('#dispatch').hidden=true;menu.hidden=false;menu.classList.add('menu-home-screen');showMenuHome();
  thumbZone.hidden=gamepad.hidden=musicButton.hidden=objective.hidden=document.querySelector('#route-menu').hidden=true;
  shootButton.hidden=true;document.getElementById('gas-control').hidden=true;
}
document.querySelector('#test-world').onclick = () => { if(window.__GC_DEV__===false)return;playMode='testing';menu.hidden=true;testing = true; if(routes.value==='maze')startMaze();else if(routes.value==='wall')startWall();else if(routes.value==='invasion')startInvasion();else if(routes.value==='pang')startPang();else if(routes.value==='race')startRacePortal();else if(routes.value==='last-shift')startLastShift();else if(routes.value==='boss-destruction'){startRun(17,0);mailBoss.hp=0;mailBoss.phase=3;beginBossDestruction(mailBoss);}else startRun(Number(routes.value)); };
function pauseRace(){if(mode!=='race'||race.paused)return;clearInput();race.paused=true;gamepad.hidden=true;document.querySelector('#race-pause').hidden=false;}
function resumeRace(){if(mode!=='race'||!race.paused)return;clearInput();race.paused=false;gamepad.hidden=false;document.querySelector('#race-pause').hidden=true;}
document.querySelector('#race-resume').onclick=resumeRace;
document.querySelector('#race-exit').onclick=openDispatch;
start.onclick = () => { testing = false; startRun(0); };
// The point where the thumb lands is neutral. Horizontal steering stays
// active during vertical gestures, so one thumb can run and jump together.
thumbZone.addEventListener('pointerdown', event => {
  if (mode !== 'running' || thumb || stick || event.button !== 0) return;
  event.preventDefault();
  thumbZone.setPointerCapture(event.pointerId);
  thumb = { id: event.pointerId, x: event.clientX, y: event.clientY,
    verticalAnchor: event.clientY, direction: 0, moved: false, started: performance.now() };
});
thumbZone.addEventListener('pointermove', event => {
  if (!thumb || thumb.id !== event.pointerId) return;
  event.preventDefault();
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
  joystick.style.setProperty('--arcade-tilt','0deg');
  joystick.classList.remove('is-held');
}

function clearInput() {
  if(mode==='race'&&race)race.gasPointer=null;
  held.clear();
  thumb = null;
  resetStick();
}

function steer(event) {
  const rect = joystick.getBoundingClientRect();
  const range = rect.width * .255;
  let x = (event.clientX - rect.left - rect.width / 2) / range;
  let y = (event.clientY - rect.top - rect.height / 2) / range;
  // The two horizontal arcade games ignore vertical thumb drift.
  if (mode === 'pang' || mode === 'invasion') {
    const deadZone = .06;
    stick.direction = Math.sign(x) * Math.min(1, Math.max(0, (Math.abs(x) - deadZone) / (.70 - deadZone)));
    joystick.style.setProperty('--arcade-tilt', (25 * stick.direction) + 'deg');
    return;
  }
  const limit = Math.max(1, Math.hypot(x, y));
  x /= limit;
  y /= limit;
  const deadZone = .14;
  stick.direction = Math.sign(x) * Math.max(0, (Math.abs(x) - deadZone) / (1 - deadZone));
  mazeDirection(x,y);
  drawStick(x * range, y * range);
}

joystick.addEventListener('pointerdown', event => {
  if(mode==='race'&&race.paused)return;
  if ((mode !== 'running' && mode !== 'maze' && mode !== 'invasion' && mode !== 'pang' && mode !== 'race') || event.button !== 0) return;
  event.preventDefault();
  if (mode !== 'running' && stick && stick.id !== event.pointerId) return;
  resetStick();
  thumb = null;
  joystick.setPointerCapture(event.pointerId);
  stick = { id: event.pointerId, direction: 0 };
  joystick.classList.add('is-held');
  steer(event);
});
joystick.addEventListener('pointermove', event => {
  if (stick?.id === event.pointerId) {
    if (mode === 'running') event.preventDefault();
    steer(event);
  }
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
const gasButton=document.getElementById('gas-control');
gasButton.addEventListener('pointerdown',e=>{if(mode!=='race'||race.paused||e.button!==0)return;e.preventDefault();race.gasPointer=e.pointerId;gasButton.setPointerCapture(e.pointerId);});
for(const type of ['pointerup','pointercancel','lostpointercapture'])gasButton.addEventListener(type,e=>{if(mode==='race'&&race.gasPointer===e.pointerId)race.gasPointer=null;});
const keys={w:'gas',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'jump',' ':'jump',x:'phase',z:'shoot'};
const actionFor=event=>keys[event.key]??keys[event.key.toLowerCase()];
window.addEventListener('keydown',event=>{
  if(mode==='race'&&race.paused)return;
  if(mode==='race'&&['ArrowUp',' ','w','W'].includes(event.key)){event.preventDefault();held.add('gas');return;}
  if(mode==='wall'||mode==='invasion'||mode==='pang'||mode==='race'){if((mode==='invasion'||mode==='pang')&&[' ','z','Z'].includes(event.key)){event.preventDefault();if(!event.repeat)shoot();return;}const a=actionFor(event);if(a==='left'||a==='right'){event.preventDefault();held.add(a);}return;}
  if(mode==='maze'){const d={ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0],ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1]}[event.key]||null;if(d){event.preventDefault();mazeDirection(...d);}return;}
  const action=actionFor(event);
  if(mode!=='running'||!action)return;
  event.preventDefault();
  if(action==='jump'){if(!event.repeat)requestJump();}
  else if(action==='phase'){if(!event.repeat)usePhase();}
  else if(action==='shoot'){if(!event.repeat)shoot();}
  else held.add(action);
});
window.addEventListener('keyup',event=>{held.delete(actionFor(event));if(['ArrowUp',' ','w','W'].includes(event.key))held.delete('gas');});
window.addEventListener('blur', clearInput);
window.addEventListener('pageshow', clearInput);
for (const type of ['pointerup','pointercancel']) {
  window.addEventListener(type, event => {
    if (stick?.id === event.pointerId) resetStick();
    if (thumb?.id === event.pointerId) finishThumb(event);
  });
}
canvas.addEventListener('pointerdown',e=>{if(mode==='wall'&&e.button===0){canvas.setPointerCapture(e.pointerId);wall.pointer=e.pointerId;wallAim(e);return;}if(mode==='maze'&&e.button===0){canvas.setPointerCapture(e.pointerId);mazeSwipe={id:e.pointerId,x:e.clientX,y:e.clientY};}});
canvas.addEventListener('pointermove',e=>{if(mode==='wall'&&wall.pointer===e.pointerId){wallAim(e);return;}if(mode==='maze'&&mazeSwipe?.id===e.pointerId){const dx=e.clientX-mazeSwipe.x,dy=e.clientY-mazeSwipe.y;if(Math.hypot(dx,dy)>12){mazeDirection(dx,dy);mazeSwipe.x=e.clientX;mazeSwipe.y=e.clientY;}}});
for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(mazeSwipe?.id===e.pointerId)mazeSwipe=null;if(wall?.pointer===e.pointerId)wall.pointer=null;if(invasion?.pointer===e.pointerId)invasion.pointer=null;});
// Suppress native iOS long-press/selection gestures only on platformer movement controls.
for (const control of [thumbZone, joystick]) {
  for (const type of ['touchstart', 'touchmove']) {
    control.addEventListener(type, event => {
      if (mode === 'running' && event.cancelable) event.preventDefault();
    }, {passive:false});
  }
}
const gameSurface = canvas.closest('main');
for (const type of ['selectstart', 'contextmenu']) {
  gameSurface.addEventListener(type, event => {
    if (!event.target.closest('select')) event.preventDefault();
  });
}
document.addEventListener('gesturestart', event => {
  event.preventDefault();
}, {passive:false});
for(const type of ['gesturechange','gestureend','dblclick']) gameSurface.addEventListener(type,e=>e.preventDefault(),{passive:false});
let menuAudioGesture=false;
document.addEventListener('pointerdown',()=>{if(!menuAudioGesture&&mode==='title'){menuAudioGesture=true;music.play(10);}}, {once:true});
function toggleGameSound() {
  const muted = music.toggle();progress.muted=Boolean(muted);persistProgress();
  musicButton.textContent = '';
  musicButton.setAttribute('aria-label', muted ? 'Sound off' : 'Sound on');
  musicButton.setAttribute('aria-pressed', String(muted));
}
// Secondary touch pointers do not reliably synthesize click in iOS WebKit.
// Handle touch directly during a race; keep mouse and keyboard click support.
function bindRaceHudTouch(button, action) {
  let touchHandled = false;
  button.addEventListener('pointerdown', event => {
    touchHandled = false;
    if (mode !== 'race' || button.hidden || event.pointerType !== 'touch' || event.button !== 0) return;
    event.preventDefault();
    touchHandled = true;
    action();
  });
  return event => {
    if (touchHandled && event && event.detail !== 0) { touchHandled = false; return; }
    touchHandled = false;
    action();
  };
}
const raceMenuButton = document.querySelector('#route-menu');
raceMenuButton.onclick = bindRaceHudTouch(raceMenuButton, () => { if(mode==='race')pauseRace();else openDispatch(); });
musicButton.addEventListener('click', bindRaceHudTouch(musicButton, toggleGameSound));
Promise.all([lastShiftArt.decode(),lastShiftRock.decode(),...Object.values(raceArt).map(a=>a.decode()),mailboxArt.decode(),mailBossArt.decode(),realmArt.decode(),railwayArt.decode(),chapterFiveArt.decode(),gargoyleArt.decode(),chandelierArt.decode(),skullArt.decode(),pangBG.decode(),pangGhost.decode(),art.decode(), routeArt.decode(), newWorldArt.decode(), chapterThreeArt.decode(), chapterFourArt.decode(), enemyArt.decode(), invasionBG.decode(),invasionGhost.decode(),...Object.values(hudArt).map(img=>img.decode())]).then(()=>{
  prepareArt();
  start.disabled=false;
  applyAudioPreferences();openDispatch();
  requestAnimationFrame(animate);
}).catch(()=>{instructions.textContent='The artwork could not load. Reopen this file in a browser.';});
