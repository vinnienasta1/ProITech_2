@echo off
echo ========================================
echo   IT Equipment Tracker - Запуск проекта
echo ========================================
echo.

echo 🚀 Запуск IT Equipment Tracker...
echo.

echo 📱 Запуск Frontend (React)...
start "Frontend - React" cmd /k "npm start"

echo.
echo ⏳ Ожидание запуска Frontend...
timeout /t 5 /nobreak >nul

echo.
echo 🔧 Запуск Backend (Node.js)...
start "Backend - Node.js" cmd /k "cd backend && npm run dev"

echo.
echo ⏳ Ожидание запуска Backend...
timeout /t 3 /nobreak >nul

echo.
echo 🌐 Открытие браузера...
start http://localhost:3000

echo.
echo ✅ Проект запущен!
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend: http://localhost:8000
echo 🗄️  База данных: MySQL (localhost:3306)
echo.
echo 💡 Для остановки закройте окна командных строк
echo.
pause
