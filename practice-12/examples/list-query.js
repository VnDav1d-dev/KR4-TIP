import { buildListTasksQuery } from '../src/query-builders.js';
const filters = { completed: false };
const { text, values } = buildListTasksQuery(filters);
console.log('filters =', filters);
console.log(text.trim().replace(/\s+/g, ' ').replace(' FROM ', '\nFROM '));
console.log('values =', values);
