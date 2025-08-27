@echo off
echo ========================================
echo   Установка MySQL для IT Equipment Tracker
echo ========================================
echo.

echo 1. Скачивание MySQL Installer...
echo Пожалуйста, скачайте MySQL Installer с официального сайта:
echo https://dev.mysql.com/downloads/installer/
echo.
echo 2. Запустите скачанный файл и выберите:
echo    - MySQL Server
echo    - MySQL Workbench (опционально)
echo    - MySQL Shell
echo.
echo 3. При установке:
echo    - Выберите "Development Computer" для конфигурации
echo    - Установите пароль для root пользователя
echo    - Оставьте порт по умолчанию (3306)
echo.
echo 4. После установки создайте базу данных:
echo    mysql -u root -p
echo    CREATE DATABASE it_equipment_tracker CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
echo    EXIT;
echo.
echo 5. Обновите файл backend/env.config с вашим паролем
echo.
echo 6. Запустите инициализацию базы данных:
echo    cd backend
echo    npm run init-db
echo.
echo 7. Запустите backend сервер:
echo    npm run dev
echo.
pause
