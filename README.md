# Campus Notes

Campus Notes - небольшая редакционная платформа по мотивам Medium. В ней можно читать материалы, выбирать темы ленты, создавать профиль автора и публиковать собственные статьи. Проект сделан для практики как пример React-приложения с авторизацией, профилями и хранением контента в Supabase.

Исходник: Build A Simple Medium Clone using React.js and Node.jsw

## Что умеет приложение

- регистрация и вход по email;
- отдельные страницы входа, регистрации и профиля;
- профиль автора с именем, аватаром и выбранными темами;
- создание статей от имени текущего пользователя;
- лента публикаций с фильтрацией по темам;
- вкладки "Для вас" и "Лучшее";
- просмотр выбранной статьи в режиме чтения;
- лайки и счетчик времени чтения;
- хранение статей, профилей и реакций в Supabase.

## Технологии

Frontend: React, TypeScript, Vite, React Router, CSS.

Backend и база данных: Supabase Auth, Supabase REST API, PostgreSQL.

## Запуск

```bash
npm install
npm run dev
```

Файл окружения:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

SQL-схема находится в `supabase/schema.sql`.

## Ссылки для сдачи

GitHub: `[URL]`

Деплой: `[URL]`

Code Climate: бейдж не подключен.

## Доступ для проверки

```text
login: [david@gmail.com]
password: [testtest]
```

## Структура

Код разложен по FSD. Основные слои: `app`, `pages`, `widgets`, `features`, `entities`, `shared`.

Основные маршруты:

- `/` - лента и чтение статей;
- `/login` - вход;
- `/signup` - регистрация;
- `/profile` - приватный профиль.
