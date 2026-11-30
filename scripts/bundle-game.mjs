import { mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = (name, encoding) => readFile(new URL('game/' + name, root), encoding);
const [index, css, music, gameplay, original, routes, enemies, worlds, mazeBanner, mazeStone, wallBanner] = await Promise.all([
  read('index.html', 'utf8'), read('styles.css', 'utf8'), read('music.js', 'utf8'),
  read('game.js', 'utf8'), read('assets/original.png'), read('assets/routes.png'), read('assets/enemies.png'), read('assets/rooftop-worlds.png'), read('assets/maze-banner.png'), read('assets/maze-stone.png'), read('assets/wall-banner.png'),
]);

const images = { original, routes, enemies, 'rooftop-worlds': worlds, 'maze-banner': mazeBanner, 'maze-stone': mazeStone, 'wall-banner': wallBanner };
const inlineGame = gameplay.replace(/\.\/assets\/(original|routes|enemies|rooftop-worlds|maze-banner|maze-stone|wall-banner)\.png/g,
  (_, name) => 'data:image/png;base64,' + images[name].toString('base64'));

const inlineScript = (html, name, script) => html.replace(
  '<script src="./' + name + '"></script>',
  () => '<script>' + script.replace(/<\/script/gi, '<\\/script') + '</script>',
);

const styled = index.replace('<link rel="stylesheet" href="./styles.css">', () => '<style>' + css + '</style>');
const html = inlineScript(inlineScript(styled, 'music.js', music), 'game.js', inlineGame);
if (html.includes('<script src=') || html.includes('./assets/')) throw new Error('Game bundle contains external dependencies.');

await mkdir(new URL('generated/', root), { recursive: true });
await writeFile(new URL('generated/game.js', root), 'export default ' + JSON.stringify(html) + ';\n');
