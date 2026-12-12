-- Выполнять только после 01_schema.sql в пустых таблицах.
INSERT INTO public.categories (id, name) VALUES
(1, 'Учёба'),
(2, 'Проект'),
(3, 'Организация');

INSERT INTO public.tasks (id, title, completed, priority, category_id, created_at) VALUES
(1, 'Изучить функции', true, 'medium', 1, '2026-12-01 09:00:00+03'),
(4, 'Подготовить модель задач', false, 'high', 2, '2026-12-02 09:00:00+03'),
(7, 'Проверить методы массивов', false, 'low', 1, '2026-12-03 09:00:00+03'),
(10, 'Оформить README', true, 'medium', 3, '2026-12-04 09:00:00+03'),
(13, 'Разобрать Promise', false, 'high', 1, '2026-12-05 09:00:00+03'),
(16, 'Проверить учебный API', true, 'high', 2, '2026-12-06 09:00:00+03'),
(19, 'Описать контракт запросов', false, 'medium', 3, '2026-12-07 09:00:00+03'),
(22, 'Подготовить демонстрацию', false, 'low', 2, '2026-12-08 09:00:00+03'),
(25, 'Исправить обработку ошибок', true, 'high', 2, '2026-12-09 09:00:00+03'),
(28, 'Добавить фильтры API', false, 'medium', 2, '2026-12-10 09:00:00+03'),
(31, 'Сверить отчёт', true, 'low', 3, '2026-12-11 09:00:00+03'),
(34, 'Провести рефакторинг клиента', false, 'high', 2, '2026-12-12 09:00:00+03');

SELECT setval(
  pg_get_serial_sequence('public.categories', 'id'),
  (SELECT max(id) FROM public.categories),
  true
);
SELECT setval(
  pg_get_serial_sequence('public.tasks', 'id'),
  (SELECT max(id) FROM public.tasks),
  true
);
