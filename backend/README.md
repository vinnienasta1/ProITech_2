# IT Equipment Tracker - Backend

Backend сервер для системы учета IT техники, написанный на Node.js с Express и MySQL.

## 🚀 Возможности

- **RESTful API** для управления техникой и пользователями
- **JWT аутентификация** с ролевой системой
- **MySQL база данных** с оптимизированными запросами
- **Валидация данных** с express-validator
- **Безопасность** с helmet, CORS и rate limiting
- **Логирование** всех операций с техникой

## 🛠 Технологии

- **Node.js** - среда выполнения
- **Express.js** - веб-фреймворк
- **MySQL2** - драйвер для MySQL
- **JWT** - аутентификация
- **Bcrypt** - хеширование паролей
- **Express-validator** - валидация данных

## 📋 Требования

- Node.js 16+
- MySQL 8.0+
- npm или yarn

## 🔧 Установка и настройка

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка базы данных

1. Создайте MySQL базу данных:
```sql
CREATE DATABASE it_equipment_tracker CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Скопируйте файл конфигурации:
```bash
cp env.example .env
```

3. Отредактируйте `.env` файл:
```env
# Конфигурация сервера
PORT=8000
NODE_ENV=development

# Конфигурация MySQL
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=it_equipment_tracker

# JWT секрет
JWT_SECRET=your_super_secret_jwt_key_here

# Настройки безопасности
BCRYPT_ROUNDS=12
SESSION_TIMEOUT=3600000

# Настройки CORS
CORS_ORIGIN=http://localhost:3000
```

### 3. Инициализация базы данных

```bash
npm run init-db
```

Это создаст все необходимые таблицы и добавит тестовые данные.

## 🚀 Запуск

### Режим разработки (с автоперезагрузкой)

```bash
npm run dev
```

### Продакшн режим

```bash
npm start
```

Сервер будет доступен по адресу: `http://localhost:8000`

## 📊 API Endpoints

### Аутентификация
- `POST /api/auth/register` - Регистрация пользователя
- `POST /api/auth/login` - Вход в систему
- `GET /api/auth/verify` - Проверка токена
- `POST /api/auth/change-password` - Смена пароля
- `POST /api/auth/logout` - Выход из системы

### Техника
- `GET /api/equipment` - Список всей техники
- `GET /api/equipment/:id` - Получить технику по ID
- `POST /api/equipment` - Добавить новую технику
- `PUT /api/equipment/:id` - Обновить технику
- `DELETE /api/equipment/:id` - Удалить технику

### Пользователи
- `GET /api/users` - Список всех пользователей
- `GET /api/users/:id` - Получить пользователя по ID
- `POST /api/users` - Создать нового пользователя
- `PUT /api/users/:id` - Обновить пользователя
- `DELETE /api/users/:id` - Удалить пользователя
- `GET /api/users/stats/departments` - Статистика по отделам

### Дашборд
- `GET /api/dashboard/stats` - Общая статистика
- `GET /api/dashboard/recent-activity` - Последняя активность
- `GET /api/dashboard/monthly-stats` - Статистика по месяцам
- `GET /api/dashboard/top-equipment` - Топ техники
- `GET /api/dashboard/notifications` - Уведомления

## 🗄️ Структура базы данных

### Основные таблицы:
- **users** - Пользователи системы
- **equipment** - Техника
- **equipment_history** - История изменений техники
- **inventory_sessions** - Сессии инвентаризации
- **inventory_items** - Элементы инвентаризации

### Связи:
- Пользователи могут иметь назначенную технику
- Вся активность с техникой логируется
- Поддержка инвентаризации с отслеживанием статусов

## 🔐 Роли пользователей

- **admin** - Полный доступ ко всем функциям
- **manager** - Управление техникой и пользователями
- **user** - Просмотр и базовая работа с техникой

## 📝 Тестовые данные

После инициализации базы данных будут созданы:

### Пользователи:
- **admin** / admin123 - Администратор системы
- **manager** / manager123 - Менеджер проектов
- **ivanov** / user123 - Разработчик
- **petrov** / user123 - Менеджер маркетинга
- **sidorov** / user123 - Бухгалтер

### Техника:
- 8 единиц различной техники (ноутбуки, мониторы, принтеры и т.д.)
- Различные статусы (активна, в ремонте, неактивна)
- Назначена пользователям по отделам

## 🛡️ Безопасность

- **JWT токены** для аутентификации
- **Хеширование паролей** с bcrypt
- **Валидация входных данных**
- **CORS настройки** для защиты от CSRF
- **Rate limiting** для защиты от DDoS
- **Helmet** для защиты заголовков

## 🔍 Логирование

Все API запросы логируются с временными метками:
```
2024-01-15T10:30:00.000Z - GET /api/equipment
2024-01-15T10:30:05.000Z - POST /api/auth/login
```

## 📈 Мониторинг

- Отслеживание производительности запросов
- Логирование ошибок с детальной информацией
- Мониторинг подключений к базе данных

## 🚀 Развертывание

### Docker (опционально)

```bash
# Сборка образа
docker build -t it-equipment-backend .

# Запуск контейнера
docker run -p 8000:8000 --env-file .env it-equipment-backend
```

### PM2 (для продакшена)

```bash
npm install -g pm2
pm2 start server.js --name "it-equipment-backend"
pm2 startup
pm2 save
```

## 🐛 Отладка

Для включения детального логирования установите:
```env
NODE_ENV=development
DEBUG=app:*
```

## 📞 Поддержка

При возникновении проблем:
1. Проверьте логи сервера
2. Убедитесь в корректности настроек базы данных
3. Проверьте права доступа к MySQL
4. Убедитесь в корректности переменных окружения

---

**Разработано с ❤️ для IT компаний**
