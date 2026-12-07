import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const source = await readFile(new URL('../game/music.js', import.meta.url), 'utf8');
const { songs, bossExplosionSamples, finalLetterChimeNotes, finalVictoryNotes, deliveryNotes, hitNotes, pickupNotes, defeatNotes, orbNotes, shotNotes, slipLoop, portalSamples, popSamples, invasionHitSamples, mazeDefeatNotes, raceBeepNotes, raceGoNotes, raceCrashSamples, raceSkidSamples, engineSamples } = runInNewContext(source.slice(0, source.indexOf('const music =')) + '\n({ songs, bossExplosionSamples, finalLetterChimeNotes, finalVictoryNotes, deliveryNotes, hitNotes, pickupNotes, defeatNotes, orbNotes, shotNotes, slipLoop, portalSamples, popSamples, invasionHitSamples, mazeDefeatNotes, raceBeepNotes, raceGoNotes, raceCrashSamples, raceSkidSamples, engineSamples })');
const folder = new URL('../generated/', import.meta.url);
await mkdir(folder, { recursive: true });
const rate = 22050;
function tone(buffer, note, start, duration, gain, voice, harmonic = 1) {
  if (!note) return;
  const frequency = 440 * 2 ** ((note - 69) / 12) * harmonic;
  for (let i = 0; i < duration * rate; i++) {
    const t = i / rate;
    const cycle = t * frequency;
    const sample = voice === 'triangle' ? 2 / Math.PI * Math.asin(Math.sin(cycle * Math.PI * 2)) : Math.sin(cycle * Math.PI * 2);
    const volume = t < .024 ? gain * t / .024 : gain * (.0001 / gain) ** ((t - .024) / (duration - .024));
    buffer[(Math.round(start * rate) + i) % buffer.length] += sample * volume;
  }
}

async function writeWav(filename, buffer) {
  const wav = Buffer.alloc(44 + buffer.length * 2);
  wav.write('RIFF'); wav.writeUInt32LE(wav.length - 8, 4); wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(rate, 24); wav.writeUInt32LE(rate * 2, 28);
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34);
  wav.write('data', 36); wav.writeUInt32LE(buffer.length * 2, 40);
  buffer.forEach((sample, i) => wav.writeInt16LE(Math.round(sample * .72 * 32767), 44 + i * 2));
  await writeFile(new URL(filename, folder), wav);
}

for (const [index, song] of songs.entries()) {
  const buffer = new Float32Array(Math.round(song.step * song.melody.length * rate));
  song.melody.forEach((note, i) => {
    const at = song.step * i;
    tone(buffer, note, at, song.step * 1.2, .064, song.voice);
    tone(buffer, note, at, song.step * 1.5, .064 * song.overtones, 'sine', 2);
    if (i % 4 === 0) tone(buffer, song.bass[i / 4], at, song.step * 3.8, .075, 'sine');
    if (song.beat && i % 2 === 0) tone(buffer, 30, at, .12, .05, 'triangle');
  });
  await writeWav('route-' + (index + 1) + '.wav', buffer);
}
for (const [filename, notes, length] of [
  ['final-letter-chime.wav', finalLetterChimeNotes, 1.55], ['final-victory.wav', finalVictoryNotes, 4.6], ['delivery.wav', deliveryNotes, .85], ['hit.wav', hitNotes, .3],
  ['pickup.wav', pickupNotes, .28], ['defeat.wav', defeatNotes, .35],
  ['maze-defeat.wav', mazeDefeatNotes, .42], ['orb.wav', orbNotes, .51], ['shot.wav', shotNotes, .11],
]) {
  const buffer = new Float32Array(Math.ceil(rate * length));
  for (const note of notes) tone(buffer, ...note);
  await writeWav(filename, buffer);
}

await writeWav('portal.wav', portalSamples(rate));
await writeWav('pop.wav', popSamples(rate));
await writeWav('invasion-hit.wav', invasionHitSamples(rate));

const shimmer = new Float32Array(Math.round(rate * slipLoop.length));
for (let i = 0; i < shimmer.length; i++) {
  const phase = 2 * Math.PI * i / rate;
  const pulse = .84 - .16 * Math.cos(phase * slipLoop.tremolo);
  shimmer[i] = pulse * (slipLoop.gains[0] * Math.sin(phase * slipLoop.fundamental) + slipLoop.gains[1] * Math.sin(phase * slipLoop.overtone));
}
await writeWav('slip.wav', shimmer);

for(const [name,notes] of [['race-beep.wav',raceBeepNotes],['race-go.wav',raceGoNotes]]){const b=new Float32Array(rate*.4);for(const n of notes)tone(b,...n);await writeWav(name,b);}
await writeWav('race-engine.wav',engineSamples(rate));
await writeWav('race-rival.wav',engineSamples(rate,true));

await writeWav("race-crash.wav",raceCrashSamples(rate));

await writeWav("race-skid.wav",raceSkidSamples(rate));

// Preserve the selected original soundtrack byte-for-byte.
await writeFile(new URL('spooky-jazz.wav', folder), await readFile(new URL('../game/spooky-jazz.wav', import.meta.url)));

await writeWav("boss-explosion.wav",bossExplosionSamples(rate));
