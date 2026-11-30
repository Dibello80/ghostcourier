import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const source = await readFile(new URL('../game/music.js', import.meta.url), 'utf8');
const songs = runInNewContext(source.slice(0, source.indexOf('const music =')) + '\nsongs');
const folder = new URL('../generated/', import.meta.url);
await mkdir(folder, { recursive: true });
const rate = 22050;
for (const [index, song] of songs.entries()) {
  const buffer = new Float32Array(Math.round(song.step * song.melody.length * rate));
  function tone(note, start, duration, gain, voice, harmonic = 1) {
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
  song.melody.forEach((note, i) => {
    const at = song.step * i;
    tone(note, at, song.step * 1.2, .064, song.voice);
    tone(note, at, song.step * 1.5, .064 * song.overtones, 'sine', 2);
    if (i % 4 === 0) tone(song.bass[i / 4], at, song.step * 3.8, .075, 'sine');
    if (song.beat && i % 2 === 0) tone(30, at, .12, .05, 'triangle');
  });
  const wav = Buffer.alloc(44 + buffer.length * 2);
  wav.write('RIFF'); wav.writeUInt32LE(wav.length - 8, 4); wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(rate, 24); wav.writeUInt32LE(rate * 2, 28);
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34);
  wav.write('data', 36); wav.writeUInt32LE(buffer.length * 2, 40);
  buffer.forEach((sample, i) => wav.writeInt16LE(Math.round(sample * .72 * 32767), 44 + i * 2));
  await writeFile(new URL('route-' + (index + 1) + '.wav', folder), wav);
}
