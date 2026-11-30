const fs=require('fs'),vm=require('vm'),assert=require('assert');
const nop=()=>{};const els=new Map();const el=()=>({hidden:false,style:{setProperty:nop},classList:{toggle:nop,add:nop,remove:nop},addEventListener:nop,setAttribute:nop,focus:nop,add:nop,closest:()=>get('main'),getContext:()=>new Proxy({},{get:()=>nop}),querySelector:()=>el()});const get=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};const ctx={document:{querySelector:get,createElement:el,getElementById:get,addEventListener:nop},window:{addEventListener:nop},Image:class{decode(){return new Promise(()=>{})}},Option:class{},performance:{now:()=>1000},requestAnimationFrame:nop,music:new Proxy({},{get:()=>nop}),console};vm.createContext(ctx);vm.runInContext(fs.readFileSync('game/game.js','utf8'),ctx);vm.runInContext(`
startMaze(1234);
const reachable=mazeDistances(...mazeStart);
if(mazeRows.some(r=>r.length!==15))throw Error('row width');
for(const k of [...maze.letters,...maze.orbs,mazeKey(...mazeExit),...mazeHomes.map(h=>mazeKey(...h))])if(!reachable.has(k))throw Error('unreachable '+k);
console.log('Reachable cells:',reachable.size,'letters:',maze.total,'orbs:',maze.orbs.size);
if(mode!=='mazeIntro')throw Error('intro missing');mode='maze';maze.ready=0;maze.desired=[1,0];tickMaze(.24);if(maze.p.x!==8)throw Error('move failed');
maze.p=mazeActor(1,1,'courier');maze.desired=[-1,0];tickMaze(.24);if(maze.p.x!==1)throw Error('wall failed');
maze.p=mazeActor(1,3,'courier');mazeCollect();if(maze.power!==8)throw Error('power failed');
maze.enemies[0]=mazeActor(1,3,'bat');maze.desired=null;tickMaze(.001);if(maze.enemies[0].wait!==3)throw Error('enemy defeat failed');
maze.power=0;maze.invuln=0;maze.enemies[1]=mazeActor(1,3,'hound');tickMaze(.001);if(health!==2)throw Error('damage failed');
maze.p=mazeActor(...mazeExit,'courier');mazeCollect();if(mode!=='maze')throw Error('premature delivery');maze.letters.clear();maze.p=mazeActor(...mazeExit,'courier');mazeCollect();if(mode!=='mazeDone')throw Error('completion failed');
startMaze(500);if(health!==3||score!==500)throw Error('retry failed');
startRun(5,0);testing=false;level.mail.forEach((l,i)=>collected.add(i));player.x=level.mailbox;player.y=489;tick(0);if(mode!=='done'||start.textContent!=='Enter the Phantom Maze')throw Error('transition failed');start.onclick();if(mode!=='mazeIntro'||score!==500)throw Error('transition start failed');console.log('Movement, walls, orb, defeat, damage, win, retry and level 6 transition passed.');
`,ctx);
