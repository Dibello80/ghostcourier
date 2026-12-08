const fs=require('fs'),vm=require('vm');
const nop=()=>{},els=new Map(),store=new Map();
const el=()=>({hidden:false,disabled:false,options:[],value:'',style:{setProperty:nop},classList:{toggle:nop,add:nop,remove:nop},addEventListener:nop,setAttribute:nop,focus:nop,add(o){this.options.push(o);},replaceChildren(){this.options=[];},closest:()=>get('main'),getContext:()=>new Proxy({},{get:()=>nop}),querySelector:()=>el()});
const get=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};
const ctx={document:{querySelector:get,createElement:el,getElementById:get,addEventListener:nop},window:{__GC_DEV__:false,addEventListener:nop},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},Image:class{decode(){return new Promise(()=>{})}},Option:class{constructor(text,value){this.text=text;this.value=value;this.disabled=false;}},performance:{now:()=>1000},requestAnimationFrame:nop,music:new Proxy({},{get:()=>nop}),console};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('game/game.js','utf8'),ctx);vm.runInContext(`
for(let i=0;i<17;i++){
 for(let j=0;j<20;j++){startRun(i);const h=enemies.find(e=>e.type==='hound'&&e.x===level.mailbox-145);if(!h)throw Error('missing fixed mailbox guard '+i);if(!level.platforms.some(p=>p.x<=h.x-h.range&&p.end>=h.x+h.range&&p.y===489))throw Error('guard outside platform '+i);if(runOrb.x>=level.end*.65+1)throw Error('orb out of bounds');player.x=h.x-70;player.y=489;updateHound(h,.01);updateHound(h,1);updateHound(h,.02);if(!Number.isFinite(h.timer)||!Number.isFinite(h.position))throw Error('invalid hound movement '+i);}
}
console.log('All 17 regular stages: fixed guardian home, safe patrol, independent orb placement and finite hound motion verified.');`,ctx);
