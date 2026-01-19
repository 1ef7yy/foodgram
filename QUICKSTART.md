# Foodgram - Быстрый старт

## Минимальные требования
- Docker
- Docker Compose

## Запуск за 3 шага

### Windows:
```bash
quickstart.bat
```

### Linux/Mac:
```bash
chmod +x quickstart.sh
./quickstart.sh
```

### Или вручную:
```bash
cd infra
cp .env.example .env
docker compose up -d
```

## После запуска

1. Откройте http://localhost
2. Войдите в админку http://localhost/admin/ (admin@admin.com / admin)
3. Создайте теги в админке
4. Начинайте создавать рецепты!

## Полезные команды

```bash
# Остановить проект
docker compose down

# Удалить с данными
docker compose down -v

# Посмотреть логи
docker compose logs -f backend

# Выполнить команду в контейнере
docker compose exec backend python manage.py <команда>
```

## Подробная документация

- [README.md](README.md) - полная документация
- [docs/API.md](docs/API.md) - API документация

## Структура проекта

```
foodgram/
├── backend/          # Django + DRF
├── frontend/         # React (заготовка)
├── infra/           # Docker конфигурация
├── data/            # Данные (ингредиенты)
└── docs/            # Документация
```

## Технологии

- Django 4.2
- Django REST Framework 3.14
- PostgreSQL 13
- Docker & Docker Compose
- Nginx
- React 18

## Автор

Проект выполнен в рамках обучения в Яндекс.Практикум
