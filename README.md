# Clothing Store Admin

Vue 3 и Vue Router с локальными стилями AdminLTE / Bootstrap.

Запуск: npm.cmd run dev. Сборка: npm.cmd run build.

Авторизация восстановлена: src/services/api.js — Axios, src/stores/auth.js — токен, профиль, вход, выход и refresh. Pinia сохраняет только токен в localStorage.

API: POST /api/admin/auth/login, GET /api/admin/auth/admin, POST /api/admin/auth/logout и POST /api/admin/auth/refresh. Обновление JWT запускается после 401; отдельного refresh-токена нет. Сетевые ошибки обычных запросов не удаляют сессию. При явном выходе локальная сессия очищается даже при недоступности сервера.

Маршруты админки защищены restrictedRoute и authGuard. Логин доступен по /login. Настройки API находятся в .env.example; локальные значения можно задать в .env.local.

Страницы каталога остаются заготовками. Роли пока не подключены к API; их текущая логика и данные находятся в RolesPage.vue и src/components/roles/.

Кнопка «Новая роль» открывает модалку, крестик, «Отмена» и Escape закрывают её. Создание роли пока не подключено.

При размещении на сервере для адресов приложения нужно возвращать index.html.

## Laravel Sail

Запусти контейнеры в папке бэкенда: ./vendor/bin/sail up -d.
В папке фронтенда выполни npm install и npm run dev (в Windows — npm.cmd).
Админка доступна по http://localhost:5174. Порт 5173 зарезервирован Sail.

Vite проксирует /api на http://127.0.0.1:80. Если в Sail изменён APP_PORT, задай API_PROXY_TARGET=http://127.0.0.1:<APP_PORT> в .env.local и перезапусти Vite.
VITE_API_BASE_URL оставь /api/admin, чтобы запросы шли через тот же origin.
В production настрой проксирование /api в веб-сервере: прокси Vite работает только при разработке.
