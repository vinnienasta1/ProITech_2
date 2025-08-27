# IT Equipment Tracker

Полнофункциональная система учета IT техники для компаний, состоящая из React frontend'а и Node.js backend'а с MySQL базой данных.

## 🚀 Архитектура

- **Frontend**: React 18 с адаптивным дизайном
- **Backend**: Node.js + Express + MySQL
- **База данных**: MySQL 8.0+ с оптимизированной структурой
- **Аутентификация**: JWT токены с ролевой системой

## 🛠 Технологии

### Frontend
- React 18, React Router, Styled Components
- Lucide React для иконок
- Адаптивный дизайн для всех устройств

### Backend
- Node.js, Express.js
- MySQL2 для работы с базой данных
- JWT аутентификация
- Bcrypt для хеширования паролей
- Express-validator для валидации

## 📱 Возможности

- **Дашборд** - статистика и мониторинг
- **Управление техникой** - CRUD операции с поиском и фильтрацией
- **Управление пользователями** - ролевая система и права доступа
- **Инвентаризация** - планирование и проведение проверок
- **История изменений** - полное логирование всех операций
- **Уведомления** - автоматические уведомления о проблемах

## 🚀 Быстрый старт

### Предварительные требования

- Node.js 16+
- MySQL 8.0+
- npm или yarn

### 1. Клонирование и установка

```bash
git clone <repository-url>
cd it-equipment-tracker
```

### 2. Frontend

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm start
```

Frontend будет доступен по адресу: `http://localhost:3000`

### 3. Backend и MySQL

#### Автоматическая установка (Windows)

```bash
# Запуск PowerShell скрипта
.\setup-mysql.ps1
```

#### Ручная установка

1. **Установка MySQL:**
   - Скачайте MySQL Installer с [официального сайта](https://dev.mysql.com/downloads/installer/)
   - Установите MySQL Server, MySQL Workbench (опционально)
   - Запомните пароль для root пользователя

2. **Создание базы данных:**
   ```sql
   CREATE DATABASE it_equipment_tracker 
   CHARACTER SET utf8mb4 
   COLLATE utf8mb4_unicode_ci;
   ```

3. **Настройка backend:**
   ```bash
   cd backend
   cp env.example .env
   # Отредактируйте .env файл с вашими настройками MySQL
   ```

4. **Установка зависимостей backend:**
   ```bash
   npm install
   ```

5. **Инициализация базы данных:**
   ```bash
   npm run init-db
   ```

6. **Запуск backend сервера:**
   ```bash
   npm run dev
   ```

Backend будет доступен по адресу: `http://localhost:8000`

## 📊 Структура проекта

```
it-equipment-tracker/
├── public/                 # Статические файлы frontend'а
├── src/                    # Исходный код React приложения
│   ├── components/         # Переиспользуемые компоненты
│   ├── pages/             # Страницы приложения
│   ├── styles/            # Styled Components стили
│   ├── App.js             # Главный компонент
│   └── index.js           # Точка входа
├── backend/                # Backend сервер
│   ├── config/            # Конфигурация базы данных
│   ├── routes/            # API роуты
│   ├── server.js          # Основной файл сервера
│   └── init-db.js         # Инициализация БД
├── package.json            # Зависимости frontend'а
└── README.md               # Документация
```

## 🔐 Тестовые учетные данные

После инициализации базы данных будут созданы:

### Пользователи системы:
- **admin** / admin123 - Администратор (полный доступ)
- **manager** / manager123 - Менеджер (управление техникой)
- **ivanov** / user123 - Разработчик (базовый доступ)

### MySQL:
- **Пользователь**: root (или it_user)
- **Пароль**: (установленный при установке) или it_password_2024
- **База данных**: it_equipment_tracker

## 📊 API Endpoints

### Аутентификация
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход
- `GET /api/auth/verify` - Проверка токена

### Техника
- `GET /api/equipment` - Список техники
- `POST /api/equipment` - Добавление
- `PUT /api/equipment/:id` - Обновление
- `DELETE /api/equipment/:id` - Удаление

### Пользователи
- `GET /api/users` - Список пользователей
- `POST /api/users` - Создание
- `PUT /api/users/:id` - Обновление

### Дашборд
- `GET /api/dashboard/stats` - Статистика
- `GET /api/dashboard/recent-activity` - Активность

## 🗄️ База данных

### Основные таблицы:
- **users** - Пользователи и роли
- **equipment** - Техника и её характеристики
- **equipment_history** - История изменений
- **inventory_sessions** - Сессии инвентаризации
- **inventory_items** - Результаты проверок

### Особенности:
- Автоматическое создание таблиц при инициализации
- Тестовые данные для быстрого старта
- Оптимизированные SQL запросы
- Поддержка UTF-8 для русского языка

## 🛡️ Безопасность

- **JWT токены** с настраиваемым временем жизни
- **Хеширование паролей** с bcrypt (12 раундов)
- **Валидация данных** на всех уровнях
- **CORS настройки** для защиты от CSRF
- **Rate limiting** для защиты от DDoS
- **Helmet** для защиты заголовков HTTP

## 📈 Мониторинг и логирование

- Логирование всех API запросов
- Отслеживание изменений в технике
- Мониторинг активности пользователей
- Автоматические уведомления о проблемах

## 🚀 Развертывание

### Разработка
```bash
# Frontend
npm start

# Backend
cd backend
npm run dev
```

### Продакшн
```bash
# Frontend
npm run build

# Backend
cd backend
npm start
```

### Docker (опционально)
```bash
# Сборка и запуск
docker-compose up --build
```

## 🔧 Настройка

### Переменные окружения

Создайте файл `.env` в папке `backend/`:

```env
PORT=8000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=it_equipment_tracker
JWT_SECRET=your_secret_key
CORS_ORIGIN=http://localhost:3000
```

### Кастомизация

- Цвета и стили в `src/styles/`
- API роуты в `backend/routes/`
- Структура БД в `backend/config/database.js`

## 🐛 Отладка

### Frontend
- React Developer Tools
- Console браузера
- Network tab для API запросов

### Backend
- Логи сервера в консоли
- MySQL Workbench для БД
- Postman для тестирования API

## 📞 Поддержка

При возникновении проблем:

1. **Frontend не запускается:**
   - Проверьте версию Node.js (16+)
   - Очистите npm кэш: `npm cache clean --force`
   - Переустановите зависимости: `rm -rf node_modules && npm install`

2. **Backend не подключается к БД:**
   - Проверьте статус MySQL службы
   - Убедитесь в корректности настроек в `.env`
   - Проверьте права доступа пользователя БД

3. **Ошибки API:**
   - Проверьте логи backend'а
   - Убедитесь в корректности JWT токена
   - Проверьте CORS настройки

## 🎯 Планы развития

- [ ] Мобильное приложение (React Native)
- [ ] Экспорт данных в Excel/PDF
- [ ] Интеграция с системами мониторинга
- [ ] API для внешних систем
- [ ] Расширенная аналитика и отчеты
- [ ] Система уведомлений в реальном времени

## 🤝 Вклад в проект

1. Форкните репозиторий
2. Создайте ветку для новой функции
3. Внесите изменения
4. Создайте Pull Request

## 📄 Лицензия

MIT License - см. файл [LICENSE](LICENSE) для деталей.

---

**Разработано с ❤️ для IT компаний**

*Система учета техники, которая действительно работает!*
