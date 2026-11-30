# ХОД Future Academy

## Локальный запуск

Из папки проекта с Node.js 24 выполните:

```powershell
npm.cmd ci --prefix backend
npm.cmd ci --prefix frontend/vite-project
npm.cmd run build --prefix frontend/vite-project
npm.cmd start --prefix backend
```

Откройте [http://127.0.0.1:3001](http://127.0.0.1:3001). Разделы сайта показывают справочное содержание. Сервер обслуживает авторизацию и приём заявок. Для разработки можно параллельно запустить `npm.cmd run dev --prefix frontend/vite-project` и открыть [http://localhost:5174](http://localhost:5174).

Сервер создаёт базу SQLite в `backend/data`. Для отдельной базы при тестировании задайте `FUTURE_DATA_DIR`. Порт API можно изменить через `PORT`. При работе через Vite на нестандартном порту API задайте `FUTURE_API_TARGET` перед запуском фронтенда.

## Заявки

Форма на главной странице доступна и без аккаунта. Заявки сохраняются в SQLite. Для просмотра из папки проекта выполните:

```powershell
npm.cmd run applications --prefix backend
```

Команда выводит JSON. Если сервер использует другой каталог данных, задайте тот же `FUTURE_DATA_DIR`.

## Проверки

```powershell
npm.cmd test --prefix backend
npm.cmd run lint --prefix frontend/vite-project
npm.cmd run build --prefix frontend/vite-project
```
