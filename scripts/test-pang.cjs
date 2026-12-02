const fs=require('fs'),vm=require('vm');
const nop=()=>{};const els=new Map();const el=()=>({hidden:false,style:{setProperty:nop},classList:{toggle:nop,add:nop,remove:nop},addEventListener:nop,setAttribute:nop,focus:nop,add:nop,closest:()=>get('main'),getContext:()=>new Proxy({},{get:()=>nop}),querySelector:()=>el()});const get=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};const ctx={document:{querySelector:get,createElement:el,getElementById:get,addEventListener:nop},window:{addEventListener:nop},Image:class{decode(){return new Promise(()=>{})}},Option:class{},performance:{now:()=>1000},requestAnimationFrame:nop,music:new Proxy({},{get:()=>nop}),console};vm.createContext(ctx);vm.runInContext(fs.readFileSync('game/game.js','utf8'),ctx);vm.runInContext(`
startPang(100);mode='pang';pang.ready=0;
if(pang.bubbles.length!==2||pang.bubbles[0].c!==1||pang.bubbles[1].c!==2)throw Error('initial red and blue');
if(Math.abs(pang.bubbles[1].vx)<=Math.abs(pang.bubbles[0].vx))throw Error('blue speed');
function clearBubbles(){let n=0;while(pang.bubbles.length&&mode==='pang'){popPang(pang.bubbles[0]);if(++n>30)throw Error('split runaway');}}
clearBubbles();if(pang.mail!==2||mode!=='pang')throw Error('initial letter limit');
tickPang(0);if(pang.bubbles.length!==1||pang.nextLetter!==1)throw Error('reinforcement one');
clearBubbles();if(pang.mail!==3||mode!=='pang')throw Error('third letter');
tickPang(0);if(pang.bubbles.length!==1||pang.nextLetter!==2)throw Error('reinforcement two');
clearBubbles();if(pang.mail!==4||mode!=='pangReturn'||pang.bubbles.length!==0||score!==1600)throw Error('victory or points '+score);
startPang(200);mode='pang';pang.ready=0;health=1;pang.bubbles[0].x=pang.x;pang.bubbles[0].y=pangFloatY();pang.bubbles[0].r=22;tickPang(0);if(mode!=='pangDone')throw Error('loss');start.onclick();if(mode!=='pangIntro'||health!==3||pang.bubbles.length!==2||score!==200)throw Error('retry');
mode='pang';pang.ready=0;for(let i=0;i<6000;i++){pang.invuln=2;tickPang(.016);if(!pang.bubbles.every(b=>[b.x,b.y,b.vx,b.vy].every(Number.isFinite)))throw Error('physics');if(pang.bubbles.length>8)throw Error('crowding');}console.log('Pang split, staged letters, victory, retry and 6000 physics frames passed');`,ctx);
