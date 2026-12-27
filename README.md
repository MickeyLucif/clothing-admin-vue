# Clothing Store Admin

Vue 3 и Vue Router с локальными стилями AdminLTE / Bootstrap.

## Laravel Sail

Запусти контейнеры в папке бэкенда: ./vendor/bin/sail up -d.
В папке фронтенда выполни npm install и npm run dev (в Windows — npm.cmd).
Админка доступна по http://localhost:5174. Порт 5173 зарезервирован Sail.

Vite проксирует /api на http://127.0.0.1:80. Если в Sail изменён APP_PORT, задай API_PROXY_TARGET=http://127.0.0.1:<APP_PORT> в .env.local и перезапусти Vite.
VITE_API_BASE_URL оставь /api/v1/admin, чтобы запросы шли через тот же origin.
В production настрой проксирование /api в веб-сервере: прокси Vite работает только при разработке.
