# HouseKeepingWeb-admin

Админка отеля: React + TypeScript, PWA. Рассчитана на компьютер, на телефоне меню уходит наверх.
Приложение горничной живёт отдельно, в [HouseKeepingWeb](https://github.com/NikolayShipitsin/HouseKeepingWeb).
Языки: русский, английский, грузинский.

## Запуск

Нужны Node 24 и запущенные [HouseKeepingDatabase](https://github.com/NikolayShipitsin/HouseKeepingDatabase)
и [HouseKeeping](https://github.com/NikolayShipitsin/HouseKeeping) (порт 8011).

```bash
npm install
npm run dev    # http://localhost:5174
```

Демо-отели и пользователей создаёт `npm run seed` в HouseKeepingWeb.

`npm run dev:phone` открывает админку для телефонов в той же сети Wi-Fi. Адрес API меняется переменной `API_TARGET`.

## Проверки

```bash
npm run lint && npm run typecheck && npm test
npm run e2e    # сквозные тесты в установленном Chrome, с живым бэкендом
```

Сквозные тесты создают свои отели и людей и удаляют только их.

## Сборка

`npm run build` кладёт готовые файлы в `dist`. Сервер должен отдавать `index.html` на все неизвестные адреса
и передавать `/api` бэкенду. Установка как приложения требует HTTPS.

## Как устроено

- `src/session`: вход, регистрация, токен. `src/places`: выбор отеля.
- `src/admin`: разделы админки, их тексты в `src/admin/text`.
- `src/i18n`: общие тексты. Если в каком-то языке нет строки, проект не соберётся.

Фото и поломки пока не сделаны: их ещё нет в бэкенде. Поэтому требование фото в чек-листах не показывается.
