const assert = require('node:assert/strict');
const fs = require('node:fs');
(async()=>{
 const {createPortalPlayback}=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('game/portal-playback.js')).toString('base64'));
 let plays=0,seeks=0,fail=1,enabled=true;
 const p={playing:false,currentTime:0,pause(){this.playing=false},async seekTo(){seeks++;this.currentTime=0},play(){plays++;if(fail>0){fail--;return;}this.playing=true;}};
 const c=createPortalPlayback(p,()=>enabled,{sleep:async()=>{},warn:()=>{}});
 assert.equal(await c.start(),true);assert.equal(plays,2);assert.equal(seeks,2);
 assert.equal(await c.start(),true);assert.equal(plays,3);
 enabled=false;assert.equal(await c.start(),false);assert.equal(plays,3);
 enabled=true;let release;const d=createPortalPlayback(p,()=>true,{sleep:()=>new Promise(r=>{release=r}),warn:()=>{}});const pending=d.start();d.cancel();release();assert.equal(await pending,false);assert.equal(plays,3);
 fail=3;assert.equal(await c.start(),false);assert.equal(plays,6);
 console.log('Portal retry, repeat, mute, cancel and retry limit passed');
})().catch(e=>{console.error(e);process.exit(1)});
