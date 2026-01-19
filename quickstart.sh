#!/bin/bash

# Скрипт быстрого запуска проекта Foodgram

echo "========================================="
echo "  Foodgram - Quick Start Script"
echo "========================================="
echo ""

# Проверка наличия Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker не установлен. Установите Docker и повторите попытку."
    exit 1
fi

# Проверка наличия Docker Compose
if ! command -v docker compose &> /dev/null; then
    echo "❌ Docker Compose не установлен. Установите Docker Compose и повторите попытку."
    exit 1
fi

echo "✅ Docker и Docker Compose установлены"
echo ""

# Переход в директорию infra
cd infra || exit

# Проверка наличия .env файла
if [ ! -f .env ]; then
    echo "📝 Создание .env файла из .env.example..."
    cp .env.example .env
    echo "⚠️  ВНИМАНИЕ: Отредактируйте файл infra/.env перед запуском в продакшен!"
    echo ""
fi

echo "🚀 Запуск контейнеров..."
docker compose up -d

echo ""
echo "⏳ Ожидание запуска сервисов..."
sleep 10

echo ""
echo "========================================="
echo "  ✅ Проект успешно запущен!"
echo "========================================="
echo ""
echo "🌐 Приложение доступно по адресу: http://localhost"
echo "🔑 Админ-панель: http://localhost/admin/"
echo ""
echo "📊 Данные для входа в админку:"
echo "   Email: admin@admin.com"
echo "   Пароль: admin"
echo ""
echo "📝 Не забудьте создать теги через админ-панель:"
echo "   1. Войдите в админку"
echo "   2. Перейдите в раздел 'Теги'"
echo "   3. Создайте несколько тегов (например: Завтрак, Обед, Ужин)"
echo ""
echo "📦 Ингредиенты загружаются автоматически при первом запуске"
echo ""
echo "🛑 Для остановки проекта выполните: docker compose down"
echo "🗑️  Для полной очистки: docker compose down -v"
echo ""
