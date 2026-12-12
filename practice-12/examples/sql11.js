// Консольный клиент для первого SELECT из ПР11. Использует установленный в ПР12 pg.
import { readFile } from 'node:fs/promises';
import { Client, types } from 'pg';
types.setTypeParser(1082, date => date);
const source = await readFile(new URL('../../practice-11/sql/03_queries.sql', import.meta.url), 'utf8');
const sql = source.slice(source.indexOf('SELECT'), source.indexOf(';') + 1);
const db = new Client({ connectionString: process.env.PR11_URL });
await db.connect();
try {
  console.log('PostgreSQL /', db.database);
  console.log(sql);
  const { rows, fields } = await db.query(sql);
  const keys = fields.map(f => f.name);
  const grid = [keys, ...rows.map(row => keys.map(k => String(row[k])))];
  const widths = keys.map((_, i) => Math.max(...grid.map(r => r[i].length)));
  const line = cells => cells.map((v, i) => v.padEnd(widths[i])).join(' | ');
  console.log(line(keys));
  console.log(widths.map(w => '-'.repeat(w)).join('-+-'));
  for (const row of grid.slice(1)) console.log(line(row));
  console.log('Строк получено —', rows.length);
} finally {
  await db.end();
}
