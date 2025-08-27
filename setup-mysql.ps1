# Скрипт установки MySQL для IT Equipment Tracker
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Установка MySQL для IT Equipment Tracker" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Проверка наличия MySQL
try {
    $mysqlVersion = mysql --version 2>$null
    if ($mysqlVersion) {
        Write-Host "✅ MySQL уже установлен: $mysqlVersion" -ForegroundColor Green
        Write-Host "Переходим к настройке базы данных..." -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ MySQL не найден. Начинаем установку..." -ForegroundColor Red
}

# Проверка наличия Chocolatey
Write-Host "Проверяем наличие Chocolatey..." -ForegroundColor Yellow
try {
    choco --version | Out-Null
    Write-Host "✅ Chocolatey найден" -ForegroundColor Green
} catch {
    Write-Host "❌ Chocolatey не найден. Устанавливаем..." -ForegroundColor Red
    
    # Установка Chocolatey
    Write-Host "Установка Chocolatey..." -ForegroundColor Yellow
    Set-ExecutionPolicy Bypass -Scope Process -Force
    [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
    iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
    
    # Обновление PATH
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
}

# Установка MySQL через Chocolatey
Write-Host "Установка MySQL Server..." -ForegroundColor Yellow
try {
    choco install mysql -y
    Write-Host "✅ MySQL Server установлен" -ForegroundColor Green
} catch {
    Write-Host "❌ Ошибка установки MySQL через Chocolatey" -ForegroundColor Red
    Write-Host "Попробуйте установить вручную с https://dev.mysql.com/downloads/installer/" -ForegroundColor Yellow
    exit 1
}

# Ожидание запуска службы MySQL
Write-Host "Ожидание запуска службы MySQL..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Создание базы данных
Write-Host "Создание базы данных..." -ForegroundColor Yellow
try {
    # Создание SQL файла
    $sqlContent = @"
CREATE DATABASE IF NOT EXISTS it_equipment_tracker 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE it_equipment_tracker;

-- Создание пользователя для приложения (опционально)
CREATE USER IF NOT EXISTS 'it_user'@'localhost' IDENTIFIED BY 'it_password_2024';
GRANT ALL PRIVILEGES ON it_equipment_tracker.* TO 'it_user'@'localhost';
FLUSH PRIVILEGES;
"@

    $sqlContent | Out-File -FilePath "create_database.sql" -Encoding UTF8
    
    # Выполнение SQL команд
    Get-Content create_database.sql | mysql -u root
    Write-Host "✅ База данных создана успешно" -ForegroundColor Green
    
    # Удаление временного файла
    Remove-Item "create_database.sql"
    
} catch {
    Write-Host "❌ Ошибка создания базы данных" -ForegroundColor Red
    Write-Host "Выполните команды вручную:" -ForegroundColor Yellow
    Write-Host "mysql -u root -p" -ForegroundColor White
    Write-Host "CREATE DATABASE it_equipment_tracker CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" -ForegroundColor White
    Write-Host "EXIT;" -ForegroundColor White
}

# Обновление конфигурации backend
Write-Host "Обновление конфигурации backend..." -ForegroundColor Yellow
try {
    $envFile = "backend\env.config"
    if (Test-Path $envFile) {
        $content = Get-Content $envFile -Raw
        $content = $content -replace 'DB_PASSWORD=', 'DB_PASSWORD=it_password_2024'
        $content | Out-File $envFile -Encoding UTF8
        Write-Host "✅ Конфигурация обновлена" -ForegroundColor Green
    }
} catch {
    Write-Host "❌ Ошибка обновления конфигурации" -ForegroundColor Red
}

Write-Host ""
Write-Host "🎉 Установка MySQL завершена!" -ForegroundColor Green
Write-Host ""
Write-Host "Следующие шаги:" -ForegroundColor Yellow
Write-Host "1. Перейдите в папку backend: cd backend" -ForegroundColor White
Write-Host "2. Инициализируйте базу данных: npm run init-db" -ForegroundColor White
Write-Host "3. Запустите сервер: npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Тестовые учетные данные MySQL:" -ForegroundColor Cyan
Write-Host "Пользователь: root (без пароля) или it_user / it_password_2024" -ForegroundColor White
Write-Host "База данных: it_equipment_tracker" -ForegroundColor White
Write-Host ""

Read-Host "Нажмите Enter для продолжения..."
