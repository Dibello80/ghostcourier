const fs=require('fs'),vm=require('vm');
let hitCount=0;const nop=()=>{};const els=new Map();const el=()=>({hidden:false,style:{setProperty:nop},classList:{toggle:nop,add:nop,remove:nop},addEventListener:nop,setAttribute:nop,focus:nop,add:nop,closest:()=>get('main'),getContext:()=>new Proxy({},{get:()=>nop}),querySelector:()=>el()});const get=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};const ctx={document:{querySelector:get,createElement:el,getElementById:get,addEventListener:nop},window:{addEventListener:nop},Image:class{decode(){return new Promise(()=>{})}},Option:class{},performance:{now:()=>1000},requestAnimationFrame:nop,music:new Proxy({},{get:(_,key)=>key==='invasionHit'?()=>hitCount++:nop}),console};vm.createContext(ctx);vm.runInContext(fs.readFileSync('game/game.js','utf8'),ctx);vm.runInContext(`
startInvasion(1000);if(mode!=='invasionIntro'||invasion.foes.length!==30||invasion.foes.filter(f=>f.mail).length!==4)throw Error('setup');
portalTime=5.2;animate(1020);if(mode!=='invasion')throw Error('intro');
invasion.ready=0;invasion.fire=100;invasion.enemyFire=100;held.add('right');tickInvasion(.02);held.clear();if(invasion.x<=288)throw Error('movement');
for(const f of invasion.foes.filter(f=>f.mail)){invasion.shots=[{x:f.x+invasion.shift,y:f.y+invasion.drop}];tickInvasion(0);}
if(mode!=='invasionReturn'||invasion.mail!==4||score!==1900||!invasion.foes.some(f=>f.alive))throw Error('victory');
portalTime=4.2;animate(1040);if(mode!=='running'||levelIndex!==9||score!==1900)throw Error('return');
startInvasion(500);mode='invasion';invasion.ready=0;invasion.fire=100;invasion.enemyFire=100;
for(let i=0;i<3;i++){invasion.invuln=0;invasion.hostile=[{x:invasion.x,y:invasion.y}];tickInvasion(0);}
if(mode!=='invasionDone'||health!==0)throw Error('loss');start.onclick();if(mode!=='invasionIntro'||health!==3||score!==500)throw Error('retry');
console.log('Invasion setup, intro, movement, letter hits, victory, return, damage and retry passed.');`,ctx);

if(hitCount!==3)throw Error("Expected one damage cue per lost heart, including final hit");
console.log("Invasion damage audio cue passed.");
