const fs=require('fs'),vm=require('vm');
const nop=()=>{};const els=new Map();const el=()=>({hidden:false,style:{setProperty:nop},classList:{toggle:nop,add:nop,remove:nop},addEventListener:nop,setAttribute:nop,focus:nop,add:nop,closest:()=>get('main'),getContext:()=>new Proxy({},{get:()=>nop}),querySelector:()=>el()});const get=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};const ctx={document:{querySelector:get,createElement:el,getElementById:get,addEventListener:nop},window:{addEventListener:nop},Image:class{decode(){return new Promise(()=>{})}},Option:class{},performance:{now:()=>1000},requestAnimationFrame:nop,music:new Proxy({},{get:()=>nop}),console};vm.createContext(ctx);vm.runInContext(fs.readFileSync('game/game.js','utf8'),ctx);vm.runInContext(`
if(levels.length!==16)throw Error('route count');
for(let i=6;i<9;i++){
 startRun(i,1000);testing=false;
 if(level.required!==[8,10,12][i-6]||level.platforms[0].y!==489)throw Error('route setup');
 for(const letter of level.mail)if(!level.platforms.some(p=>letter.x>=p.x&&letter.x<=p.end&&Math.abs(p.y-letter.y-34)<=4))throw Error('mail placement');
 for(let j=1;j<level.platforms.length;j++){const a=level.platforms[j-1],b=level.platforms[j];const rise=a.y-b.y,gap=b.x-a.end;const t=(472+Math.sqrt(472*472-2020*rise))/1010;if(!Number.isFinite(t)||gap>223*t-15)throw Error('jump geometry');}
 const h=enemies.find(e=>e.type==='hound');player.x=h.x-70;player.y=489;updateHound(h,.01);if(!Number.isFinite(h.timer))throw Error('hound warning');updateHound(h,1);updateHound(h,.02);if(!Number.isFinite(h.position))throw Error('hound position');
 level.mail.forEach((_,j)=>collected.add(j));player.x=level.mailbox;player.y=489;player.vx=player.vy=0;tick(0);if(mode!==(i===8?'invasionIntro':'done')||score!==1500)throw Error('delivery');
 if(i<8)start.onclick();if(i<8&&(mode!=='running'||levelIndex!==i+1||score!==1500))throw Error('next route');if(i===8&&mode!=='invasionIntro')throw Error('final route');
}
console.log('Levels 7–9: route setup, letter placement, jump geometry, hound behavior, delivery and progression passed.');`,ctx);
