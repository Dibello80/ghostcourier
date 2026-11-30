// Each step is an eighth note. MIDI notes, with 0 indicating a rest.
const songs = [
  { step: .38, voice: 'sine', melody: [69,0,72,76,74,0,72,67,69,0,65,69,67,0,64,0],
    bass: [45,45,41,43], overtones: .27, beat: false },
  { step: .29, voice: 'triangle', melody: [67,74,75,74,70,0,65,67,63,67,70,74,72,70,65,0],
    bass: [43,46,39,41], overtones: .16, beat: true },
  { step: .32, voice: 'triangle', melody: [52,0,59,53,0,64,62,59,50,57,60,0,55,58,61,0],
    bass: [40,40,38,43], overtones: .35, beat: true },
];

const music = (() => {
  const native = window.ReactNativeWebView;
  const send = (type, value) => native.postMessage(JSON.stringify({ type, value }));
  let context, master, bus, timer, song, next, step, muted = false;
  function tone(note, start, duration, gain, type, multiplier = 1) {
    if (!note) return;
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = 440 * 2 ** ((note - 69) / 12) * multiplier;
    volume.gain.setValueAtTime(.0001, start);
    volume.gain.linearRampToValueAtTime(gain, start + .024);
    volume.gain.exponentialRampToValueAtTime(.0001, start + duration);
    oscillator.connect(volume).connect(bus);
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
  function stop() {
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
  return { play, stop, toggle };
})();
