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
];

const deliveryNotes = [
  [72, 0, .20, .16, 'sine'],
  [76, .09, .24, .14, 'triangle'],
  [79, .18, .29, .13, 'sine'],
  [84, .28, .50, .12, 'sine'],
  [72, .28, .42, .06, 'sine'],
];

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
const raceBeepNotes=[[81,0,.16,.16,'sine']];
const raceGoNotes=[[93,0,.28,.18,'triangle']];
function engineSamples(rate,rival=false){const b=new Float32Array(rate);for(let i=0;i<rate;i++){const t=i/rate,f=rival?76:54,p=2*Math.PI*f*t; b[i]=.13*Math.sin(p)+.12*Math.sin(2*p)+.085*Math.sin(3*p)+.055*Math.sin(5*p)+.035*Math.sin(7*p)+.022*Math.sin(9*p)+.045*Math.sin(2*Math.PI*(rival?23:18)*t)*Math.sin(4*p);}return b;}
const music = (() => {
  const native = window.ReactNativeWebView;
  const send = (type, value) => native.postMessage(JSON.stringify({ type, value }));
  let shimmer;
  let context, master, bus, timer, song, next, step, muted = false;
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
  let raceLoops=[];
  function raceEngines(values){if(native){send('raceEngines',values);return;}if(!values){for(const q of raceLoops){q.source.stop();q.gain.disconnect();}raceLoops=[];return;}if(!context)return;if(!raceLoops.length){for(let i=0;i<2;i++){const samples=engineSamples(context.sampleRate,!!i),buffer=context.createBuffer(1,samples.length,context.sampleRate);buffer.copyToChannel(samples,0);const source=context.createBufferSource(),gain=context.createGain();source.buffer=buffer;source.loop=true;gain.gain.value=0;source.connect(gain).connect(master);source.start();raceLoops.push({source,gain});}}raceLoops.forEach((q,i)=>{q.source.playbackRate.setTargetAtTime(i?1.05:Math.max(.65,values[0]),context.currentTime,.1);q.gain.gain.setTargetAtTime(i?values[1]*.25:.43,context.currentTime,.1);});}
  function stop() {
    if(raceLoops.length)raceEngines(null);
    if (native) { send("stop"); return; }
    clearInterval(timer);
    if (!bus) return;
    const old = bus;
    bus = null;
    old.gain.setTargetAtTime(0, context.currentTime, .035);
    setTimeout(() => old.disconnect(), 220);
  }
  function play(index) {
    if (native) { send("route", index); return; }
    stop();
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    if (!context) {
      context = new Audio();
      master = context.createGain();
      master.gain.value = muted ? 0 : .72;
      master.connect(context.destination);
    }
    context.resume().catch(() => {});
    song = songs[index];
    bus = context.createGain();
    bus.connect(master);
    step = 0;
    next = context.currentTime + .055;
    schedule();
    timer = setInterval(schedule, 45);
  }
  function toggle() {
    muted = !muted;
    if (native) send("mute", muted);
    if (master) master.gain.setTargetAtTime(muted ? 0 : .72, context.currentTime, .045);
    return muted;
  }
  function cue(type, notes) {
    if (native) { send(type); return; }
    if (muted || !context || context.state !== 'running') return;
    const start = context.currentTime + .025;
    for (const [note, offset, duration, gain, voice] of notes) {
      tone(note, start + offset, duration, gain, voice, 1, master);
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
      oscillator.connect(gain).connect(master);
      oscillator.addEventListener('ended', () => gain.disconnect(), { once: true });
      oscillator.start(now);
      return oscillator;
    });
  }
  function portal() {
    if (native) {send('portal');return;}
    if(muted || !context || context.state!=='running')return;
    const samples=portalSamples(context.sampleRate);
    const buffer=context.createBuffer(1,samples.length,context.sampleRate);
    buffer.copyToChannel(samples,0);
    const source=context.createBufferSource();source.buffer=buffer;
    source.connect(master);source.start();
  }
  return {
    play, stop, toggle, slip, portal, raceEngines, raceBeep:()=>cue('raceBeep',raceBeepNotes),raceGo:()=>cue('raceGo',raceGoNotes),
    pop: () => {if(native){send('pop');return;}if(muted||!context||context.state!=='running')return;const samples=popSamples(context.sampleRate);const buffer=context.createBuffer(1,samples.length,context.sampleRate);buffer.copyToChannel(samples,0);const source=context.createBufferSource();source.buffer=buffer;source.connect(master);source.start();},
    delivery: () => cue('delivery', deliveryNotes),
    invasionHit: () => {if(native){send('invasionHit');return;}if(muted||!context||context.state!=='running')return;const samples=invasionHitSamples(context.sampleRate);const buffer=context.createBuffer(1,samples.length,context.sampleRate);buffer.copyToChannel(samples,0);const source=context.createBufferSource();source.buffer=buffer;source.connect(master);source.start();},
    hit: () => cue('hit', hitNotes),
    pickup: () => cue('pickup', pickupNotes),
    defeat: () => cue('defeat', defeatNotes),
    mazeDefeat: () => cue('mazeDefeat', mazeDefeatNotes),
    orb: () => cue('orb', orbNotes),
    shot: () => cue('shot', shotNotes),
  };
})();
