const routeMix = [0.9016, 0.955, 0.955, 0.871, 0.8913, 0.871, 0.9441, 0.0452, 0.9661, 0.7499, 0.89];
const cueMix = {raceBeep:.55,raceGo:.45,raceSkid:.5,raceCrash:.8,bossExplosion:.8,invasionHit:.65};
// Each step is an eighth note. MIDI notes, with 0 indicating a rest.
const songs = [
  { step: .38, voice: 'sine', melody: [69,0,72,76,74,0,72,67,69,0,65,69,67,0,64,0],
    bass: [45,45,41,43], overtones: .27, beat: false },
  { step: .29, voice: 'triangle', melody: [67,74,75,74,70,0,65,67,63,67,70,74,72,70,65,0],
    bass: [43,46,39,41], overtones: .16, beat: true },
  { step: .32, voice: 'triangle', melody: [52,0,59,53,0,64,62,59,50,57,60,0,55,58,61,0],
    bass: [40,40,38,43], overtones: .35, beat: true },
  { step: .19, voice: 'triangle', melody: [57,64,69,64,60,67,72,67,58,65,70,65,56,63,68,63,57,64,69,72,74,72,69,64,55,62,67,70,68,65,64,0], bass: [45,48,46,44,45,45,43,40], overtones: .22, beat: true },
  { step: .26, voice: 'triangle', melody: [69,76,72,76,71,74,68,0,69,76,81,76,77,72,74,0,67,74,71,74,65,72,69,72,68,71,74,71,76,74,71,0], bass: [45,40,45,41,43,41,40,40], overtones: .34, beat: false },
  { step: .21, voice: 'triangle', melody: [69,72,76,72,68,71,74,71,65,69,72,69,67,71,74,76,69,76,81,76,72,76,79,76,70,74,77,74,68,71,76,0], bass: [45,40,41,43,45,48,46,40], overtones: .25, beat: true },
  { step: .18, voice: 'triangle', melody: [64,0,67,71,64,0,70,67,62,0,65,69,62,0,68,65,64,67,71,76,74,71,67,64,63,66,69,72,71,66,63,0], bass: [40,40,38,38,40,40,39,35], overtones: .19, beat: true },
  { step:.205, voice:'triangle', melody:[50,0,50,57,53,0,52,49,50,57,62,65,64,61,57,0,46,53,58,62,60,58,55,53,45,52,57,61,64,61,57,0,62,69,65,62,64,61,57,0,58,65,70,69,67,65,62,0,55,62,67,70,69,67,65,62,57,64,69,73,76,73,69,0], bass:[38,38,38,33,34,34,33,33,38,38,34,34,31,31,33,33], overtones:.32, beat:true },

  {step:.36,voice:'sine',melody:[72,76,79,0,81,79,76,74,72,74,76,0,67,72,74,0,76,79,84,0,83,79,76,0,74,77,81,79,76,74,72,0,69,72,77,0,79,77,74,72,71,74,79,0,77,74,71,0,72,76,79,84,81,79,76,0,74,76,72,0,67,72,0,0],bass:[48,45,48,43,48,48,43,48,41,41,43,43,48,45,43,48],overtones:.48,beat:false},
  {step:.42,voice:'sine',melody:[57,64,69,0,72,71,69,64,65,69,72,0,74,72,69,65,67,71,74,0,76,74,71,67,64,68,71,76,74,71,68,0],bass:[45,45,41,41,43,43,40,40],overtones:.30,beat:false},
];

// Original boss-specific impact: descending bass, filtered noise and paper crackle.
function bossExplosionSamples(rate){const b=new Float32Array(Math.round(rate*1.12));let seed=34891,low=0,phase=0;for(let i=0;i<b.length;i++){const t=i/rate;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const n=seed/2147483648-1;low+=.14*(n-low);phase+=2*Math.PI*(42+85*Math.exp(-t*9))/rate;const attack=Math.min(1,t/.009);const bass=.46*Math.sin(phase)*Math.exp(-t*5.3);const boom=.52*low*Math.exp(-t*4.5);const crack=.22*(n-low)*Math.exp(-t*12)+.1*n*Math.exp(-t*5)*(Math.sin(t*143)**12);b[i]=attack*Math.max(0,Math.min(1,(1.12-t)/.12))*(bass+boom+crack);}return b;}
const finalLetterChimeNotes=[[76,0,.53,.12,'sine'],[81,.10,.65,.11,'sine'],[84,.23,.85,.10,'sine'],[88,.39,.9,.075,'sine'],[93,.55,.95,.045,'sine']];

const deliveryNotes = [
  [72, 0, .20, .16, 'sine'],
  [76, .09, .24, .14, 'triangle'],
  [79, .18, .29, .13, 'sine'],
  [84, .28, .50, .12, 'sine'],
  [72, .28, .42, .06, 'sine'],
];

const finalVictoryNotes = [[62, 0, 0.36, 0.12, "triangle"], [74, 0, 0.36, 0.045, "sine"], [65, 0.32, 0.36, 0.12, "triangle"], [77, 0.32, 0.36, 0.045, "sine"], [69, 0.64, 0.4, 0.12, "triangle"], [81, 0.64, 0.4, 0.045, "sine"], [74, 0.96, 0.62, 0.12, "triangle"], [86, 0.96, 0.62, 0.045, "sine"], [72, 1.65, 0.35, 0.12, "triangle"], [84, 1.65, 0.35, 0.045, "sine"], [69, 1.97, 0.35, 0.12, "triangle"], [81, 1.97, 0.35, 0.045, "sine"], [73, 2.29, 0.43, 0.12, "triangle"], [85, 2.29, 0.43, 0.045, "sine"], [74, 2.76, 1.5, 0.12, "triangle"], [86, 2.76, 1.5, 0.045, "sine"], [38, 0, 0.65, 0.06, "triangle"], [50, 0, 0.65, 0.06, "triangle"], [57, 0, 0.65, 0.06, "triangle"], [34, 0.96, 0.65, 0.06, "triangle"], [53, 0.96, 0.65, 0.06, "triangle"], [58, 0.96, 0.65, 0.06, "triangle"], [43, 1.65, 0.65, 0.06, "triangle"], [55, 1.65, 0.65, 0.06, "triangle"], [60, 1.65, 0.65, 0.06, "triangle"], [45, 2.29, 0.65, 0.06, "triangle"], [57, 2.29, 0.65, 0.06, "triangle"], [61, 2.29, 0.65, 0.06, "triangle"], [38, 2.76, 1.4, 0.06, "triangle"], [54, 2.76, 1.4, 0.06, "triangle"], [57, 2.76, 1.4, 0.06, "triangle"], [62, 2.76, 1.4, 0.06, "triangle"]];

const hitNotes = [
  [49, 0, .12, .21, 'triangle'],
  [41, .045, .21, .19, 'sine'],
];

const pickupNotes = [
  [81, 0, .10, .105, 'sine'],
  [88, .062, .18, .12, 'sine'],
];
const defeatNotes = [
  [55, 0, .12, .17, 'triangle'],
  [67, .047, .16, .15, 'triangle'],
  [74, .105, .21, .095, 'sine'],
];

const orbNotes = [
  [60, 0, .19, .10, 'triangle'],
  [67, .08, .22, .12, 'sine'],
  [72, .16, .27, .14, 'triangle'],
  [79, .21, .28, .10, 'sine'],
];
const shotNotes = [
  [76, 0, .065, .24, 'triangle'],
  [64, .015, .085, .16, 'sine'],
];

// Integer cycles across the loop keep the shimmer seamless.
const slipLoop = { length: .4, fundamental: 175, overtone: 350, tremolo: 2.5, gains: [.048, .020] };

// Original wavering spectral sweep shared by native and browser audio.
const portalDuration=2.4;
function portalSamples(rate) {
  const data=new Float32Array(Math.round(rate*portalDuration));
  let phase=0;
  for(let i=0;i<data.length;i++){
    const t=i/rate, p=t/portalDuration;
    const wobble=Math.sin(2*Math.PI*(2.8*t+1.15*t*t));
    const frequency=(340-205*p)*Math.pow(2,.40*wobble);
    phase+=2*Math.PI*frequency/rate;
    const envelope=Math.min(1,t/.12)*Math.pow(Math.max(0,1-p),1.2);
    data[i]=envelope*(.72+.28*wobble)*(.18*Math.sin(phase)+.065*Math.sin(2*phase)+.025*Math.sin(3*phase));
  }
  return data;
}
function popSamples(rate){const a=new Float32Array(Math.round(rate*.12));let phase=0;for(let i=0;i<a.length;i++){const t=i/rate;phase+=2*Math.PI*(190+950*Math.exp(-t*45))/rate;a[i]=.42*Math.sin(phase)*Math.min(1,t/.002)*Math.exp(-t*40);}return a;}
const mazeDefeatNotes = [[65,0,.12,.42,'triangle'],[77,.07,.12,.38,'triangle'],[89,.14,.17,.31,'sine'],[96,.22,.18,.24,'triangle']];
// Original short arcade damage burst for Phantom Invasion.
function invasionHitSamples(rate){
 const a=new Float32Array(Math.round(rate*.28));let phase=0,seed=12345;
 for(let i=0;i<a.length;i++){const t=i/rate;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const noise=seed/4294967296*2-1;phase+=2*Math.PI*(95+260*Math.exp(-t*14))/rate;const env=Math.min(1,t/.003)*Math.exp(-t*13);a[i]=env*(.42*Math.sign(Math.sin(phase))+.24*noise);}
 return a;
}
const raceBeepNotes=[[76,0,.22,.48,'square'],[88,0,.17,.12,'triangle']];
const raceGoNotes=[[88,0,.35,.46,'square'],[95,0,.30,.16,'triangle']];
// Original synthesized two-stroke engine loops, integer harmonics for seamless playback.
function engineSamples(rate,rival=false,style=0){const b=new Float32Array(rate);const f=rival?68:[78,49,105][style]||78;for(let i=0;i<rate;i++){const t=i/rate,p=2*Math.PI*f*t;let v=0;if(style===2&&!rival){v=.24*Math.sin(p)+.08*Math.sin(2*p)+.035*Math.sin(4*p);}else{const harmonics=style===1?12:18;for(let h=1;h<=harmonics;h++){v+=Math.sin(h*p-.22*h)/(h**.88)*Math.exp(-h/15);}v=Math.tanh(v*1.6)*.48;v*=.84+.16*Math.cos(2*Math.PI* (rival?17:23)*t);v+=.028*Math.sin(2*Math.PI* (f*7+3)*t)*Math.sin(p);}b[i]=Math.tanh(v*2)*(rival?.85:1);}return b;}
function raceCrashSamples(rate){const b=new Float32Array(Math.round(rate*.19));let phase=0;for(let i=0;i<b.length;i++){const t=i/rate;phase+=2*Math.PI*(145-65*t/.19)/rate;const env=Math.min(1,t/.018)*Math.exp(-t*23)*Math.min(1,(.19-t)/.025);b[i]=env*(.27*Math.sin(phase)+.065*Math.sin(phase*2));}return b;}
function raceSkidSamples(rate){const b=new Float32Array(Math.round(rate*.7));let seed=137,low=0;for(let i=0;i<b.length;i++){const t=i/rate;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const n=seed/4294967296*2-1;low=.7*low+.3*n;b[i]=(.29*(n-low)+.23*Math.sin(2*Math.PI*(880*t-390*t*t)+2*Math.sin(t*80)))*Math.min(1,t*45)*Math.pow(1-t/.7,1.3);}return b;}
const music = (() => {
  const native = window.ReactNativeWebView;
  const send = (type, value) => native.postMessage(JSON.stringify({ type, value }));
  let shimmer;
  let context, master, effectsBus, musicBus, bus, timer, song, next, step, muted = false, musicOn=true, effectsOn=true;
  function tone(note, start, duration, gain, type, multiplier = 1, destination = bus) {
    if (!note) return;
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = 440 * 2 ** ((note - 69) / 12) * multiplier;
    volume.gain.setValueAtTime(.0001, start);
    volume.gain.linearRampToValueAtTime(gain, start + .024);
    volume.gain.exponentialRampToValueAtTime(.0001, start + duration);
    oscillator.connect(volume).connect(destination);
    oscillator.start(start);
    oscillator.stop(start + duration + .01);
  }
  function schedule() {
    if (context.state !== 'running' || !bus) return;
    if (next < context.currentTime) next = context.currentTime + .02;
    while (next < context.currentTime + .14) {
      const note = song.melody[step];
      tone(note, next, song.step * 1.2, .064, song.voice);
      tone(note, next, song.step * 1.5, .064 * song.overtones, 'sine', 2);
      if (step % 4 === 0) tone(song.bass[step / 4], next, song.step * 3.8, .075, 'sine');
      if (song.beat && step % 2 === 0) tone(30, next, .12, .05, 'triangle');
      next += song.step;
      step = (step + 1) % song.melody.length;
    }
  }
  let raceLoops=[], raceStyle=-1, jazzAudio;
  function raceEngines(values){if(native){send('raceEngines',values);return;}if(!values){for(const q of raceLoops){q.source.stop();q.gain.disconnect();}raceLoops=[];return;}if(!context)return;const style=values[2]||0;if(raceStyle!==style&&raceLoops.length)raceEngines(null);raceStyle=style;if(!raceLoops.length){for(let i=0;i<2;i++){const samples=engineSamples(context.sampleRate,!!i,style),buffer=context.createBuffer(1,samples.length,context.sampleRate);buffer.copyToChannel(samples,0);const source=context.createBufferSource(),gain=context.createGain();source.buffer=buffer;source.loop=true;gain.gain.value=0;source.connect(gain).connect(effectsBus);source.start();raceLoops.push({source,gain});}}raceLoops.forEach((q,i)=>{q.source.playbackRate.setTargetAtTime(i?(values[4]||1):Math.max(.65,values[0]),context.currentTime,.1);q.gain.gain.setTargetAtTime(i?values[1]*.75:(values[3]===0?.65:1),context.currentTime,.1);});}
  function stop() {
    if(jazzAudio){jazzAudio.pause();jazzAudio.currentTime=0;}
    if(raceLoops.length)raceEngines(null);
    if (native) { send("stop"); return; }
    clearInterval(timer);
    if (!bus) return;
    const old = bus;
    bus = null;
    old.gain.setTargetAtTime(0, context.currentTime, .035);
    setTimeout(() => old.disconnect(), 220);
  }
  function unlock() {
    if(native)return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    if (!context) {
      context = new Audio();
      master = context.createGain();
      master.gain.value = muted ? 0 : .72;
      master.connect(context.destination);musicBus=context.createGain();effectsBus=context.createGain();musicBus.gain.value=musicOn?1:0;effectsBus.gain.value=effectsOn?1:0;musicBus.connect(master);effectsBus.connect(master);
    }
    context.resume().catch(() => {});
  }
  function play(index) {
    if(native){send("route",index);return;}
    stop();unlock();
    if(index===7){jazzAudio ||= new Audio("./spooky-jazz.wav");jazzAudio.loop=true;jazzAudio.volume=routeMix[7];jazzAudio.muted=muted||!musicOn;jazzAudio.play().catch(()=>{});return;}
    if(!context)return;
    song = songs[index===8?7:index===9?8:index===10?9:index];
    bus = context.createGain();
    bus.gain.value = routeMix[index] ?? 1;
    bus.connect(musicBus);
    step = 0;
    next = context.currentTime + .055;
    schedule();
    timer = setInterval(schedule, 45);
  }
  function toggle() {
    muted = !muted;
    if(jazzAudio)jazzAudio.muted=muted||!musicOn;
    if (native) send("mute", muted);
    if (master) master.gain.setTargetAtTime(muted ? 0 : .72, context.currentTime, .045);
    return muted;
  }
  function setPreferences(m,e,allMuted){musicOn=m;effectsOn=e;muted=allMuted;if(native){send('audioPreferences',{music:m,effects:e,muted:allMuted});return;}if(jazzAudio)jazzAudio.muted=muted||!musicOn;if(master){master.gain.value=muted?0:.72;musicBus.gain.value=musicOn?1:0;effectsBus.gain.value=effectsOn?1:0;}}
  function fadeOut(seconds){if(native){send('endingFade',seconds);return;}if(bus&&context)bus.gain.setTargetAtTime(0,context.currentTime,Math.max(.02,seconds/5));}
  function cue(type, notes) {
    if (native) { send(type); return; }
    if (muted || !context || context.state !== 'running') return;
    const start = context.currentTime + .025;
    for (const [note, offset, duration, gain, voice] of notes) {
      tone(note, start + offset, duration, gain * (cueMix[type] ?? 1), voice, 1, effectsBus);
    }
  }
  function slip(active) {
    if (native) { send('slip', active); return; }
    if (!context || Boolean(shimmer) === active) return;
    const now = context.currentTime;
    if (!active) {
      for (const oscillator of shimmer) oscillator.stop(now);
      shimmer = null;
      return;
    }
    if (context.state !== 'running') return;
    shimmer = [slipLoop.fundamental, slipLoop.overtone].map((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = frequency;
      gain.gain.value = slipLoop.gains[index];
      oscillator.connect(gain).connect(effectsBus);
      oscillator.addEventListener('ended', () => gain.disconnect(), { once: true });
      oscillator.start(now);
      return oscillator;
    });
  }
  function portal() {
    if (native) {send('portal');return;}
    if(muted || !effectsOn)return;
    unlock();
    if(!context)return;
    const samples=portalSamples(context.sampleRate);
    const buffer=context.createBuffer(1,samples.length,context.sampleRate);
    buffer.copyToChannel(samples,0);
    const source=context.createBufferSource();source.buffer=buffer;
    const mix=context.createGain();mix.gain.value=1;source.connect(mix).connect(effectsBus);source.start();
  }
  return {
    play, stop, unlock, toggle, setPreferences, fadeOut, slip, portal, raceEngines, raceCrash:()=>{if(native){send("raceCrash");return;}if(muted||!context)return;const samples=raceCrashSamples(context.sampleRate),buffer=context.createBuffer(1,samples.length,context.sampleRate);buffer.copyToChannel(samples,0);const source=context.createBufferSource();source.buffer=buffer;const mix=context.createGain();mix.gain.value=cueMix.raceCrash;source.connect(mix).connect(effectsBus);source.start();}, raceSkid:()=>{if(native){send('raceSkid');return;}if(muted||!context)return;const samples=raceSkidSamples(context.sampleRate),buffer=context.createBuffer(1,samples.length,context.sampleRate);buffer.copyToChannel(samples,0);const source=context.createBufferSource();source.buffer=buffer;const mix=context.createGain();mix.gain.value=cueMix.raceSkid;source.connect(mix).connect(effectsBus);source.start();}, raceBeep:()=>cue('raceBeep',raceBeepNotes),raceGo:()=>cue('raceGo',raceGoNotes),
    pop: () => {if(native){send('pop');return;}if(muted||!context||context.state!=='running')return;const samples=popSamples(context.sampleRate);const buffer=context.createBuffer(1,samples.length,context.sampleRate);buffer.copyToChannel(samples,0);const source=context.createBufferSource();source.buffer=buffer;const mix=context.createGain();mix.gain.value=cueMix.invasionHit;source.connect(mix).connect(effectsBus);source.start();},
    delivery: () => cue('delivery', deliveryNotes),
    bossExplosion:()=>{if(native){send('bossExplosion');return;}if(muted||!context||context.state!=='running')return;const samples=bossExplosionSamples(context.sampleRate),buffer=context.createBuffer(1,samples.length,context.sampleRate);buffer.copyToChannel(samples,0);const source=context.createBufferSource();source.buffer=buffer;source.connect(effectsBus);source.start();},
    finalLetterChime:()=>cue('finalLetterChime',finalLetterChimeNotes),
    finalVictory: () => cue('finalVictory', finalVictoryNotes),
    invasionHit: () => {if(native){send('invasionHit');return;}if(muted||!context||context.state!=='running')return;const samples=invasionHitSamples(context.sampleRate);const buffer=context.createBuffer(1,samples.length,context.sampleRate);buffer.copyToChannel(samples,0);const source=context.createBufferSource();source.buffer=buffer;source.connect(effectsBus);source.start();},
    hit: () => cue('hit', hitNotes),
    pickup: () => cue('pickup', pickupNotes),
    defeat: () => cue('defeat', defeatNotes),
    mazeDefeat: () => cue('mazeDefeat', mazeDefeatNotes),
    orb: () => cue('orb', orbNotes),
    shot: () => cue('shot', shotNotes),
  };
})();
