const fs=require('fs'),vm=require('vm');
const nop=()=>{};const els=new Map();const el=()=>({hidden:false,style:{setProperty:nop},classList:{toggle:nop,add:nop,remove:nop},addEventListener:nop,setAttribute:nop,focus:nop,add:nop,closest:()=>get('main'),getContext:()=>new Proxy({},{get:()=>nop}),querySelector:()=>el()});const get=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};const ctx={document:{querySelector:get,createElement:el,getElementById:get,addEventListener:nop},window:{addEventListener:nop},Image:class{decode(){return new Promise(()=>{})}},Option:class{},performance:{now:()=>1000},requestAnimationFrame:nop,music:new Proxy({},{get:()=>nop}),console};vm.createContext(ctx);vm.runInContext(fs.readFileSync('game/game.js','utf8'),ctx);vm.runInContext(`
startRun(0);if(bridge)throw Error('level 1 bridge');
startRun(1);if(bridge||enemies.length!==4)throw Error('level 2 setup');
if(!enemies.some(e=>e.type==='bat'&&Math.abs(e.x-790)<=36&&e.range===42))throw Error('early rooftop bat');
startRun(2);if(!bridge)throw Error('level 3 bridge missing');
player.x=bridge.x+38;player.y=bridge.y;player.grounded=true;player.vx=player.vy=0;
const left=level.platforms[6], right=level.platforms[7];
if(right.x!==1925||right.end!==2045||right.x-left.end!==185)throw Error('level 3 landing block placement');
for(const dx of [-25,25]){if(bridgeSpec.x+dx-left.end<60||right.x-(bridgeSpec.end+dx)<9)throw Error('bridge clearance');}
const initial=player.x;tick(1/60);if(player.x===initial||!player.grounded)throw Error('platform carry');
for(let i=0;i<600;i++){tick(1/60);if(!Number.isFinite(player.x)||!Number.isFinite(player.y))throw Error('nonfinite physics');}
startRun(2);if(bridgeClock!==0||bridge.x!==bridgeSpec.x)throw Error('restart');
for(const letter of level.mail)if(!level.platforms.some(p=>letter.x>=p.x&&letter.x<=p.end&&Math.abs(p.y-letter.y-34)<=4))throw Error('letter placement');
level.mail.forEach((_,i)=>collected.add(i));player.x=level.mailbox;player.y=489;tick(0);if(mode!=='mazeIntro')throw Error('maze transition');
console.log('Chapter I: enemy setup, platform carry, 600 physics frames, restart, letters and maze transition passed.');`,ctx);
