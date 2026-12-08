const fs=require('fs'),vm=require('vm');
const nop=()=>{},els=new Map(),store=new Map();
const el=()=>({hidden:false,disabled:false,options:[],value:'',style:{setProperty:nop},classList:{toggle:nop,add:nop,remove:nop},addEventListener:nop,setAttribute:nop,focus:nop,add(o){this.options.push(o);},replaceChildren(){this.options=[];},closest:()=>get('main'),getContext:()=>new Proxy({},{get:()=>nop}),querySelector:()=>el()});
const get=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};
const ctx={document:{querySelector:get,createElement:el,getElementById:get,addEventListener:nop},window:{__GC_DEV__:false,addEventListener:nop},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},Image:class{decode(){return new Promise(()=>{})}},Option:class{constructor(text,value){this.text=text;this.value=value;this.disabled=false;}},performance:{now:()=>1000},requestAnimationFrame:nop,music:new Proxy({},{get:()=>nop}),console};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('game/game.js','utf8'),ctx);vm.runInContext(`
for(let i=0;i<17;i++){const seen=new Set();for(let j=0;j<100;j++){startRun(i);const o=runOrb; if(o.x<level.end*.2||o.x>level.end*.65||!level.platforms.some(p=>o.x>=p.x+30&&o.x<=p.end-30&&o.y===p.y-32))throw Error('orb bounds '+i);seen.add(o.x+','+o.y);}if(seen.size<2)throw Error('no variation '+i);console.log('Level '+(i+1)+': '+seen.size+' distinct sampled orb positions');}
startRun(0);player.x=runOrb.x;player.y=runOrb.y+32;tick(0);if(ammo!==5||!orbTaken)throw Error('orb pickup');

`,ctx);
