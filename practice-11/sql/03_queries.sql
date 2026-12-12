-- КР4. Все открытые задачи высокого приоритета, от ранних к поздним.
SELECT id, title, completed, priority, created_at::date AS created
FROM public.tasks
WHERE completed = false AND priority = 'high'
ORDER BY created_at ASC, id ASC;

-- Q1
SELECT t.id, t.title, t.completed, t.priority, c.name AS category_name
FROM public.tasks t JOIN public.categories c ON c.id = t.category_id ORDER BY t.id;

-- Q2
SELECT id, title FROM public.tasks
WHERE NOT completed AND priority = 'high' AND category_id = 2 ORDER BY id;

-- Q3
SELECT id, title FROM public.tasks WHERE title ILIKE '%ПРОВЕР%' ORDER BY id;

-- Q4
SELECT c.id, c.name, count(t.id) AS total FROM public.categories c
LEFT JOIN public.tasks t ON t.category_id = c.id GROUP BY c.id ORDER BY c.id;

-- Q5
SELECT c.id, c.name, count(t.id) FILTER (WHERE completed) AS done,
       count(t.id) FILTER (WHERE NOT completed) AS active
FROM public.categories c LEFT JOIN public.tasks t ON t.category_id = c.id
GROUP BY c.id ORDER BY c.id;

-- Q6
SELECT c.id, c.name, count(t.id) AS total FROM public.categories c
JOIN public.tasks t ON t.category_id = c.id GROUP BY c.id
HAVING count(t.id) >= 4 ORDER BY c.id;

-- Q7
SELECT id, title, completed, priority, category_id AS "categoryId"
FROM public.tasks WHERE id = 4 ORDER BY id;
