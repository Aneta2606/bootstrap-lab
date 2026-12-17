# bootstrap-project-ai

Выборочная сборка Bootstrap 5.3 через webpack: только **контейнеры** и **сетка**.
Полный `bootstrap.scss`, утилиты, компоненты и JavaScript Bootstrap **не подключаются**.
CDN не используется.

## Стек

- webpack 5 + webpack-cli + webpack-dev-server
- sass, sass-loader, css-loader
- postcss, postcss-loader, autoprefixer
- mini-css-extract-plugin (извлечение CSS в отдельный файл)
- bootstrap 5.3.8 (только исходники Sass)

## Структура

```
package.json, package-lock.json, webpack.config.cjs, .gitignore, README.md
src/js/main.js
src/scss/main.scss, src/scss/_page.scss
app/index.html
app/dist/styles.css, app/dist/bundle.js   (генерируются сборкой)
docs/ai-log.md
```

## Установка

```bash
npm install
```

## Команды

```bash
npm start        # dev-server (webpack serve, mode development)
npm run build    # production-сборка (mode production)
```

## Что импортируется из Bootstrap

В `src/scss/main.scss` подключаются только нужные партиалы в правильном порядке:

`functions` -> `variables` -> `maps` -> `mixins` -> `containers` -> `grid`

Затем подключаются собственные стили страницы (`_page.scss`).

## Цепочка обработки SCSS

`sass-loader` (SCSS -> CSS) -> `postcss-loader` + `autoprefixer` -> `css-loader`
-> `mini-css-extract-plugin` (извлечение в `app/dist/styles.css`).

## Очистка при сборке

`output.clean: true` очищает **только** `app/dist`. Файл `app/index.html`
лежит в `app/` (вне `output.path`) и не удаляется.
