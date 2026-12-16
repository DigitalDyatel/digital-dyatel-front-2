# Команды

node version `v22.17.1`

`npx nuxt cleanup` - Удалить сгенерированные файлы `Nuxt` и кэши (`.nuxt`, `.output`, `node_modules/.vite`, `node_modules/.cache`)    
`yarn` - установить зависимости  
`yarn dev` - запуск локальной разработки  
`yarn build` - сбилдить проект
`pm2 start ecosystem.config.cjs --only 'DD_FRONT_PROMO:PROD'` — запуск промолендинга на порту 3015

# Деплой

Для нового окружения скопируйте `config-example.ts` в `config.ts` и заполните настройки. В существующем `config.ts` задайте числовое поле `isProduction` перед `yarn build`.

| Окружение | Поле в `config.ts` | Яндекс Метрика |
|---|---|---|
| `promo.digitaldyatel.ru` | `isProduction: 1` | Включена. Укажите рабочий `yandexMetrikaId`. |
| Тестовое окружение и локальная разработка | `isProduction: 0` | Отключена. |

Для каждого окружения нужна своя сборка. Рекламный лендинг доступен по ссылке. В обоих режимах индексация запрещена через метатег robots и заголовок `X-Robots-Tag: noindex`. Canonical, Schema.org и карта сайта отсутствуют.

Nuxt публикует общий `server/seo/robots.txt`. Обход разрешён, чтобы роботы могли прочитать `noindex`. Уберите из сценария деплоя прежний шаг копирования в `public/robots.txt`.
