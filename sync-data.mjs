import {readFile,writeFile} from 'node:fs/promises';
const data=JSON.parse(await readFile(new URL('../data/data-awal.json',import.meta.url),'utf8'));
if(!Array.isArray(data.records))throw Error('records harus berupa array');
await writeFile(new URL('../data/data-awal.js',import.meta.url),'window.DASHBOARD_INITIAL_DATA='+JSON.stringify(data)+';\n');
console.log('data-awal.js diperbarui.');
