# КР4 по ТИП. HTTP, SQL и PostgreSQL

**Варданян Давид Жирайрович**  ·  Группа ЭФБО-15-25

## Отчёты по практическим работам

- [ПР10. Изменение данных и интеграция с React-клиентом](practice-10/README.md)
- [ПР11. Проектирование и создание базы данных приложения](practice-11/README.md)
- [ПР12. Подключение API к базе данных](practice-12/README.md)

## Проекты

Основа проектов — [материалы курса TIP-JS](https://github.com/adyshkins/TIP-JS/tree/37fd64e6f09e728e60e6304d50eda07c398bbd1c/practices). Нужны Node.js 24, npm и локальный PostgreSQL с клиентом psql. Все команды выполняются из корня репозитория.

| Задание | Что открыть | Что проверить |
| --- | --- | --- |
| 1. PATCH | [Чтение](practice-10/src/routes.js), [запись](practice-10/src/write-routes.js), [разбор JSON](practice-10/src/json-body.js) | Ответ 200 OK. Поле completed у задачи № 4 меняется с false на true. |
| 2. SQL | [Схема](practice-11/sql/01_schema.sql), [выборка](practice-11/sql/03_queries.sql), [данные](practice-11/sql/02_seed.sql) | Первый SELECT выбирает все незавершённые задачи высокого приоритета по дате создания. Порядок — 4, 13, 34. Отдельный Q2 из ПР11 дополнительно ограничен категорией 2. |
| 3. Параметры | [Построитель](practice-12/src/query-builders.js), [вызов](practice-12/examples/list-query.js) | В SQL видно `completed = $1`, в массиве параметров — `[false]`. Проверка на null сохраняет значение false. |
| 4. Хранение | [Store](practice-12/src/store.js), [тест PostgreSQL](practice-12/checks/database.test.js) | Тест создаёт задачу, заново читает её по id, меняет статус, проверяет сохранённые поля и удаляет запись. |

## ПР10. Запрос к серверу

```sh
npm --prefix practice-10 ci
npm --prefix practice-10 test
npm --prefix practice-10 start -- 5511
```

В другой вкладке терминала выполнить запрос. Для частичного обновления достаточно передать одно изменяемое поле.

```sh
curl -i -X PATCH http://localhost:5511/api/tasks/4 -H 'Content-Type: application/json' -d '{"completed":true}'
```

## ПР11. Схема и выборка

Использовать новую учебную базу. Команды предполагают, что текущий пользователь может создавать базы на локальном PostgreSQL.

```sh
createdb tip11
psql -d tip11 -v ON_ERROR_STOP=1 -1 -f practice-11/sql/01_schema.sql -f practice-11/sql/02_seed.sql
psql -d tip11 -v ON_ERROR_STOP=1 -f practice-11/checks/schema.check.sql
psql -d tip11 -f practice-11/sql/03_queries.sql
```

Поле created_at добавлено для сортировки по условию КР4. Даты в исходном наборе учебные. Если время создания совпадёт, порядок определяет id. Для вывода только первого запроса после установки зависимостей ПР12 можно выполнить `PGDATABASE=tip11 node practice-12/examples/sql11.js`.

## ПР12. Запрос и интеграционный тест

```sh
npm --prefix practice-12 ci
node practice-12/examples/list-query.js
```

**Только для отдельной тестовой базы.** Метод reset удаляет содержимое таблиц tasks и categories и загружает исходные записи. Указывать базу с нужными данными нельзя. Схему создают один раз.

```sh
createdb tip12
psql -d tip12 -v ON_ERROR_STOP=1 -1 -f practice-12/sql/01_schema.sql -f practice-12/sql/02_seed.sql
export DATABASE_URL="postgresql://localhost:5432/tip12"
npm --prefix practice-12 run check:db
npm --prefix practice-12 test
```

Если сервер требует логин и пароль, использовать собственную локальную строку подключения к тестовой БД. Без DATABASE_URL тест PostgreSQL пропускается. Для защиты проверить строки `pass 1`, `fail 0` и `skipped 0` при запуске check:db. Сброс перед каждым запуском задаёт одинаковые начальные данные, а транзакция защищает от частичной загрузки.
