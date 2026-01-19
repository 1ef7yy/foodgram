@echo off
REM Скрипт быстрого запуска проекта Foodgram для Windows

echo =========================================
echo   Foodgram - Quick Start Script
echo =========================================
echo.

REM Проверка наличия Docker
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo X Docker не установлен. Установите Docker Desktop и повторите попытку.
    pause
    exit /b 1
)

REM Проверка наличия Docker Compose
docker compose version >nul 2>&1
if %errorlevel% neq 0 (
    echo X Docker Compose не установлен. Обновите Docker Desktop и повторите попытку.
    pause
    exit /b 1
)

echo + Docker и Docker Compose установлены
echo.

REM Переход в директорию infra
cd infra

REM Проверка наличия .env файла
if not exist .env (
    echo - Создание .env файла из .env.example...
    copy .env.example .env
    echo ! ВНИМАНИЕ: Отредактируйте файл infra\.env перед запуском в продакшен!
    echo.
)

echo ^ Запуск контейнеров...
docker compose up -d

echo.
echo - Ожидание запуска сервисов...
timeout /t 10 /nobreak >nul

echo.
echo =========================================
echo   + Проект успешно запущен!
echo =========================================
echo.
echo ^ Приложение доступно по адресу: http://localhost
echo + Админ-панель: http://localhost/admin/
echo.
echo - Данные для входа в админку:
echo    Email: admin@admin.com
echo    Пароль: admin
echo.
echo - Не забудьте создать теги через админ-панель:
echo    1. Войдите в админку
echo    2. Перейдите в раздел 'Теги'
echo    3. Создайте несколько тегов (например: Завтрак, Обед, Ужин)
echo.
echo - Ингредиенты загружаются автоматически при первом запуске
echo.
echo ! Для остановки проекта выполните: docker compose down
echo ! Для полной очистки: docker compose down -v
echo.

cd ..
pause
