const fs = require('node:fs');
const rows = fs.readFileSync(process.argv[2] || 'fixtures/rolls.tsv', 'utf8').trim().split(/\r?
/);
const [header, ...entries] = rows;
for (const [i, row] of entries.entries()) if (row.split('\t').length !== 3) throw Error(`row ${i + 2}: expected three columns`);
console.log(`${entries.length} frame records checked (${header})`);