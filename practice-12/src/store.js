import { readFile } from 'node:fs/promises';
import { buildListTasksQuery, buildUpdateTaskQuery, taskColumns } from './query-builders.js';

const noFilters = { completed: null, priority: null, categoryId: null, q: '' };

export function createPostgresStore(pool) {
  if (!pool || typeof pool.query !== 'function') throw new TypeError('Требуется пул PostgreSQL.');

  return {
    async ping() {
      const result = await pool.query('SELECT 1 AS ok');
      return result.rows[0]?.ok === 1;
    },

    async listCategories() {
      const result = await pool.query('SELECT id, name FROM public.categories ORDER BY id');
      return result.rows;
    },

    async listTasks(filters = noFilters) {
      const query = buildListTasksQuery(filters);
      const result = await pool.query(query);
      return result.rows;
    },

    async getTask(id) {
      const sql = 'SELECT ' + taskColumns + ' FROM public.tasks WHERE id = $1';
      const result = await pool.query(sql, [id]);
      return result.rows[0] ?? null;
    },

    async createTask({ title, priority, categoryId }) {
      const sql = 'INSERT INTO public.tasks (title, priority, category_id) ' +
        'VALUES ($1, $2, $3) RETURNING ' + taskColumns;
      const result = await pool.query(sql, [title, priority, categoryId]);
      return result.rows[0];
    },

    async updateTask(id, changes) {
      const query = buildUpdateTaskQuery(id, changes);
      const result = await pool.query(query);
      return result.rows[0] ?? null;
    },

    async deleteTask(id) {
      const result = await pool.query('DELETE FROM public.tasks WHERE id = $1', [id]);
      return result.rowCount === 1;
    },

    async reset() {
      const file = new URL('../sql/02_seed.sql', import.meta.url);
      const sql = await readFile(file, 'utf8');
      // Файл курса содержит четыре отдельных оператора INSERT и SELECT.
      const statements = sql.split(/;\s*(?=INSERT INTO|SELECT setval)/);
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        await client.query('DELETE FROM public.tasks');
        await client.query('DELETE FROM public.categories');
        for (const statement of statements) await client.query(statement);
        await client.query('COMMIT');
        return { reset: true, total: 12 };
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      } finally {
        client.release();
      }
    },
  };
}
