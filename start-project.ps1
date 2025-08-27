# Скрипт запуска IT Equipment Tracker
Write-Host "========================================" -ForegroundColor Green
Write-Host "  IT Equipment Tracker - Запуск проекта" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Write-Host "🚀 Запуск IT Equipment Tracker..." -ForegroundColor Cyan
Write-Host ""

# Проверка наличия Node.js
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js найден: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js не найден! Установите Node.js 16+" -ForegroundColor Red
    Read-Host "Нажмите Enter для выхода..."
    exit 1
}

# Проверка наличия npm
try {
    $npmVersion = npm --version
    Write-Host "✅ npm найден: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm не найден!" -ForegroundColor Red
    Read-Host "Нажмите Enter для выхода..."
    exit 1
}

# Проверка наличия папки backend
if (-not (Test-Path "backend")) {
    Write-Host "❌ Папка backend не найдена!" -ForegroundColor Red
    Write-Host "Убедитесь, что вы находитесь в корневой папке проекта" -ForegroundColor Yellow
    Read-Host "Нажмите Enter для выхода..."
    exit 1
}

Write-Host ""
Write-Host "📱 Запуск Frontend (React)..." -ForegroundColor Yellow
Start-Process -FilePath "cmd" -ArgumentList "/k", "npm start" -WindowStyle Normal

Write-Host ""
Write-Host "⏳ Ожидание запуска Frontend..." -ForegroundColor Cyan
Start-Sleep -Seconds 5

Write-Host ""
Write-Host "🔧 Запуск Backend (Node.js)..." -ForegroundColor Yellow
Start-Process -FilePath "cmd" -ArgumentList "/k", "cd backend && npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "⏳ Ожидание запуска Backend..." -ForegroundColor Cyan
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "🌐 Открытие браузера..." -ForegroundColor Yellow
Start-Process "http://localhost:3000"

Write-Host ""
Write-Host "✅ Проект запущен!" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "🔧 Backend: http://localhost:8000" -ForegroundColor Cyan
Write-Host "🗄️  База данных: MySQL (localhost:3306)" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 Для остановки закройте окна командных строк" -ForegroundColor Yellow
Write-Host ""

# Проверка статуса сервисов
Write-Host "🔍 Проверка статуса сервисов..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

try {
    $frontendStatus = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 5 -ErrorAction SilentlyContinue
    if ($frontendStatus.StatusCode -eq 200) {
        Write-Host "✅ Frontend работает" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠️  Frontend не отвечает (возможно, еще запускается)" -ForegroundColor Yellow
}

try {
    $backendStatus = Invoke-WebRequest -Uri "http://localhost:8000/api/dashboard/stats" -TimeoutSec 5 -ErrorAction SilentlyContinue
    if ($backendStatus.StatusCode -eq 200) {
        Write-Host "✅ Backend работает" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠️  Backend не отвечает (возможно, еще запускается)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🎉 Готово! Откройте http://localhost:3000 в браузере" -ForegroundColor Green
Write-Host ""

Read-Host "Нажмите Enter для выхода..."
