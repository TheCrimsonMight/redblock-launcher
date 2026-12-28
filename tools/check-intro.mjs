// Does every game in manifest.json ship the studio intro? Reads each game's list of files, not the game itself.
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';

const FILM = /(^|\/)RedBlockIntro\.(mp4|webm)$/i;
const file = process.argv[2] ?? new URL('../manifest.json', import.meta.url);
const { games } = JSON.parse(await fs.readFile(file, 'utf8'));
let missing = 0;
for (const { title, version, index } of games) {
  let problem = '';
  try {
    if (!index) throw new Error('it has no list of files');
    const response = await fetch(index.url);
    if (!response.ok) throw new Error(`its list of files answers ${response.status}`);
    const data = Buffer.from(await response.arrayBuffer());
    if (createHash('sha256').update(data).digest('hex') !== index.sha256) throw new Error('its list of files does not match the checksum');
    if (!JSON.parse(data).files.some(({ name, size }) => FILM.test(name) && size > 100_000)) throw new Error('RedBlockIntro.mp4 is not in it');
  } catch (error) { problem = error.message; }
  console.log(`${problem ? 'MISSING' : 'ok     '} ${title} ${version}${problem && `: ${problem}`}`);
  if (problem) missing++;
}
process.exitCode = missing ? 1 : 0;
