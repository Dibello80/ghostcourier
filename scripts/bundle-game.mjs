import { mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = (name, encoding) => readFile(new URL('game/' + name, root), encoding);
const [index, css, music, gameplay, original, routes, enemies, worlds, chapterThreeWorlds, mazeBanner, mazeStone, wallBanner, menuHome] = await Promise.all([
  read('index.html', 'utf8'), read('styles.css', 'utf8'), read('music.js', 'utf8'),
  read('game.js', 'utf8'), read('assets/original.png'), read('assets/routes.png'), read('assets/enemies.png'), read('assets/rooftop-worlds.png'), read('assets/chapter-three-worlds.png'), read('assets/maze-banner.png'), read('assets/maze-stone.png'), read('assets/wall-banner.png'), read('assets/menu-home.png'),
]);

const images = { original, routes, enemies, 'rooftop-worlds': worlds, 'chapter-three-worlds': chapterThreeWorlds, 'maze-banner': mazeBanner, 'maze-stone': mazeStone, 'wall-banner': wallBanner, 'menu-home': menuHome };
for(const name of ['last-shift','last-shift-rock','mailbox','mail-boss','shattered-realm','midnight-railway','race-player','race-bat','race-bone','race-road','race-pumpkin','race-raven','race-gargoyle','race-lamp','race-grave','race-sky','race-vampire','race-frankenstein','race-mummy','gargoyle','chandelier','spectral-skull','chapter-five-worlds','chapter-four-worlds','hud-heart','hud-envelope','hud-center','hud-side','invasion-bg','invasion-ghost','pang-bg','pang-ghost','pang-crow']) images[name]=await read('assets/'+name+'.png');
const inlineGame = gameplay.replace(/\.\/assets\/(last-shift|last-shift-rock|mailbox|mail-boss|shattered-realm|midnight-railway|race-player|race-bat|race-bone|race-road|race-pumpkin|race-raven|race-gargoyle|race-lamp|race-grave|race-sky|race-vampire|race-frankenstein|race-mummy|gargoyle|chandelier|spectral-skull|original|routes|enemies|rooftop-worlds|chapter-three-worlds|chapter-five-worlds|chapter-four-worlds|maze-banner|maze-stone|wall-banner|hud-heart|hud-envelope|hud-center|hud-side|invasion-bg|invasion-ghost|pang-bg|pang-ghost|pang-crow)\.png/g,
  (_, name) => 'data:image/png;base64,' + images[name].toString('base64'));

const inlineScript = (html, name, script) => html.replace(
  '<script src="./' + name + '"></script>',
  () => '<script>' + script.replace(/<\/script/gi, '<\\/script') + '</script>',
);

for(const name of ['menu-scene','menu-ghost','menu-dog','menu-underground']) images[name]=await read('assets/'+name+'.png');
const inlineCss = css.replace(/url\("\.\/assets\/(menu-scene|menu-ghost|menu-dog|menu-underground)\.png"\)/g, (_,name) => 'url(data:image/png;base64,' + images[name].toString('base64') + ')');
const styled = index.replace('<link rel="stylesheet" href="./styles.css">', () => '<style>' + inlineCss + '</style>');
const html = inlineScript(inlineScript(styled, 'music.js', music), 'game.js', inlineGame);
if (html.includes('<script src=') || html.includes('./assets/')) throw new Error('Game bundle contains external dependencies.');

await mkdir(new URL('generated/', root), { recursive: true });
await writeFile(new URL('generated/game.js', root), 'export default ' + JSON.stringify(html) + ';\n');

// Export the exact same mix settings used by the browser for native playback.
await writeFile(new URL("generated/audio-mix.js", root), music.slice(0, music.indexOf("const songs")) + "\nexport { routeMix, cueMix };\n");
