
export const taskColumns = `
  id,
  title,
  completed,
  priority,
  category_id AS "categoryId"`;

// В LIKE/ILIKE символы %, _ и \ имеют специальный смысл. API ПР10 выполнял
// буквальный поиск подстроки, поэтому перед добавлением % их нужно экранировать.
export function escapeLikePattern(value) {
  return value.replace(/[\\%_]/g, '\\$&');
}

export function buildListTasksQuery(filters = {}) {
  const values = [], where = [];
  if (filters.completed != null)
    where.push('completed = $' + values.push(filters.completed));
  if (filters.priority != null)
    where.push('priority = $' + values.push(filters.priority));
  if (filters.categoryId != null)
    where.push('category_id = $' + values.push(filters.categoryId));
  if (filters.q) {
    const n = values.push('%' + escapeLikePattern(filters.q) + '%');
    where.push("title ILIKE $" + n + " ESCAPE '\\'");
  }
  const clause = where.length ? ' WHERE ' + where.join(' AND ') : '';
  const text = 'SELECT ' + taskColumns + ' FROM public.tasks'
    + clause + ' ORDER BY id';
  return { text, values };
}

export function buildUpdateTaskQuery(id, changes) {
  const fields = { title: 'title', completed: 'completed', priority: 'priority', categoryId: 'category_id' };
  const names = Object.keys(changes);
  if (!names.length || names.some(name => !Object.hasOwn(fields, name))) {
    throw new TypeError('Пустой набор изменений или неизвестное поле.');
  }
  const values = [], assignments = [];
  for (const [key, column] of Object.entries(fields)) {
    if (Object.hasOwn(changes, key)) {
      assignments.push(column + ' = $' + values.push(changes[key]));
    }
  }
  const text = 'UPDATE public.tasks SET ' + assignments.join(', ') +
    ' WHERE id = $' + values.push(id) + ' RETURNING ' + taskColumns;
  return { text, values };
}
