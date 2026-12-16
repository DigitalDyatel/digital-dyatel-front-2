# Команды

node version `v22.17.1`

`npx nuxt cleanup` - Удалить сгенерированные файлы `Nuxt` и кэши (`.nuxt`, `.output`, `node_modules/.vite`, `node_modules/.cache`)    
`yarn` - установить зависимости  
`yarn dev` - запуск локальной разработки  
`yarn build` - сбилдить проект
`pm2 start ecosystem.config.cjs --only DD_2_FRONT:DEV`

# Деплой

Для нового окружения скопируйте `config-example.ts` в `config.ts` и заполните настройки. В существующем `config.ts` задайте числовое поле `isProduction` перед `yarn build`.

| Окружение | Поле в `config.ts` | Результат |
|---|---|---|
| `digitaldyatel.ru` | `isProduction: 1` | Индексация разрешена. Включены canonical, Schema.org, карта сайта и Яндекс Метрика. Укажите рабочий `yandexMetrikaId`. |
| `dtldev.ru` и локальная разработка | `isProduction: 0` | Страницы доступны без авторизации. Индексация запрещена через `noindex`. Canonical, Schema.org, карта сайта и Метрика отключены. |

Для каждого окружения нужна своя сборка. Nuxt берёт `robots.txt` из `server/seo/prod` или `server/seo/dev` автоматически. Уберите из сценария деплоя прежний шаг копирования в `public/robots.txt`. На dev обход разрешён, чтобы роботы могли прочитать `noindex`.
