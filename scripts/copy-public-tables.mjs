import {copyFile, mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';

const root = process.cwd();
const output = resolve(root, 'dist/docs');
const publishedTables = [
  'CLIPPYFIRST-NATIVE-KOREAN-UKRAINIAN-TABLE.md',
  'CLIPPYFIRST-NARROW-V36-KOREAN-UKRAINIAN-TABLE.md',
];

await mkdir(output, {recursive: true});
for (const filename of publishedTables) {
  await copyFile(resolve(root, 'docs', filename), resolve(output, filename));
}
console.log(`Published ${publishedTables.length} Korean–Ukrainian correspondence tables to dist/docs/.`);
