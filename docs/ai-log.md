# Журнал работы с ИИ (ai-log)

## Задача

Выборочная сборка Bootstrap 5.3 через webpack: только контейнеры и сетка,
без полного `bootstrap.scss`, утилит, компонентов и JavaScript Bootstrap.

## Использованная документация (MCP context7)

- Bootstrap 5.3 — выборочные Sass-импорты, порядок обязательных партиалов
  (источник: `.../site/src/content/docs/customize/sass.mdx`).
- Bootstrap 5.3 — переменные и мапы сетки: `$grid-columns`,
  `$grid-gutter-width`, `$grid-row-columns`, `$grid-breakpoints`,
  `$container-max-widths` (источник: `.../site/src/content/docs/layout/grid.mdx`).
- webpack / sass-loader — обработка SCSS и извлечение CSS в отдельный файл
  (источник: `https://webpack.js.org/loaders/sass-loader/`).

## Принятые решения

1. Bootstrap зафиксирован на `5.3.8` (major 5), другой major не применяется.
2. Классическая цепочка загрузчиков:
   `sass-loader` -> `postcss-loader` (+ `autoprefixer`) -> `css-loader`
   -> `mini-css-extract-plugin`. Встроенная экспериментальная CSS-поддержка
   webpack не используется.
3. `output.clean: true` очищает только `app/dist`; `app/index.html`
   находится вне `output.path` и сохраняется.
4. Bootstrap JS и CDN не подключаются.
5. HTML использует относительные пути `./dist/styles.css` и `./dist/bundle.js`.

## Проверки

- `npm install` -> создаётся `package-lock.json`, устанавливается `bootstrap@5.3.8`.
- `npm run build` -> создаются `app/dist/bundle.js` и `app/dist/styles.css`,
  `app/index.html` остаётся на месте.
