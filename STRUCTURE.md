# Структура проекта Foodgram

```
foodgram/
│
├── backend/                          # Django Backend приложение
│   ├── foodgram/                     # Настройки проекта
│   │   ├── __init__.py
│   │   ├── settings.py               # Основные настройки Django
│   │   ├── urls.py                   # Главный URL конфигуратор
│   │   ├── wsgi.py                   # WSGI приложение
│   │   └── asgi.py                   # ASGI приложение
│   │
│   ├── users/                        # Приложение пользователей
│   │   ├── __init__.py
│   │   ├── apps.py
│   │   ├── models.py                 # User, Subscription
│   │   └── admin.py                  # Админка пользователей
│   │
│   ├── recipes/                      # Приложение рецептов
│   │   ├── __init__.py
│   │   ├── apps.py
│   │   ├── models.py                 # Recipe, Ingredient, Tag, и др.
│   │   ├── admin.py                  # Админка рецептов
│   │   └── management/               # Management команды
│   │       └── commands/
│   │           └── load_ingredients.py
│   │
│   ├── api/                          # API приложение
│   │   ├── __init__.py
│   │   ├── apps.py
│   │   ├── serializers.py            # Сериализаторы DRF
│   │   ├── views.py                  # ViewSets и функции
│   │   ├── urls.py                   # URL маршруты API
│   │   ├── filters.py                # Фильтры для queryset
│   │   ├── permissions.py            # Кастомные permissions
│   │   └── pagination.py             # Пагинация
│   │
│   ├── manage.py                     # Django management скрипт
│   ├── requirements.txt              # Python зависимости
│   ├── Dockerfile                    # Docker образ для backend
│   └── entrypoint.sh                 # Скрипт запуска контейнера
│
├── frontend/                         # React Frontend (заготовка)
│   ├── package.json                  # Node зависимости
│   ├── Dockerfile                    # Docker образ для frontend
│   └── .gitkeep
│
├── infra/                            # Инфраструктура Docker
│   ├── docker-compose.yml            # Docker Compose конфигурация
│   ├── nginx.conf                    # Конфигурация Nginx
│   └── .env.example                  # Пример переменных окружения
│
├── data/                             # Данные проекта
│   └── ingredients.json              # База ингредиентов (370+ шт)
│
├── docs/                             # Документация
│   ├── API.md                        # Полная документация API
│   └── API_EXAMPLES.md               # Примеры запросов к API
│
├── .gitignore                        # Git ignore файл
├── README.md                         # Основная документация
├── QUICKSTART.md                     # Краткая инструкция
├── CHECKLIST.md                      # Чек-лист для проверки
├── quickstart.sh                     # Скрипт быстрого запуска (Linux/Mac)
└── quickstart.bat                    # Скрипт быстрого запуска (Windows)
```

## Описание компонентов

### Backend (Django + DRF)

**Основные модели:**
- `User` - кастомная модель пользователя с авторизацией по email
- `Recipe` - рецепт с изображением, ингредиентами, тегами
- `Ingredient` - ингредиент с единицей измерения
- `Tag` - тег для категоризации рецептов
- `RecipeIngredient` - промежуточная модель для связи M2M с количеством
- `Favorite` - избранные рецепты пользователя
- `ShoppingCart` - список покупок пользователя
- `Subscription` - подписки на авторов

**API приложение:**
- Сериализаторы с поддержкой Base64 изображений
- ViewSets для CRUD операций
- Фильтры для поиска и фильтрации
- Кастомные permissions для разграничения доступа
- Пагинация с настраиваемым параметром limit

**Аутентификация:**
- Token-based через Djoser
- Регистрация по email
- Управление профилем и аватаром

### Frontend

Заготовка для React приложения. В реальном проекте здесь будет:
- SPA на React
- Роутинг
- Формы для создания рецептов
- Компоненты для отображения рецептов
- Интеграция с API

### Инфраструктура

**Docker Compose включает:**
- `db` - PostgreSQL 13 база данных
- `backend` - Django + Gunicorn
- `frontend` - контейнер для сборки React (в продакшене)
- `nginx` - веб-сервер для проксирования и статики

**Nginx настроен на:**
- Проксирование API запросов на backend
- Раздачу статических файлов
- Раздачу медиа файлов
- SPA frontend приложение

**Volumes:**
- `postgres_data` - данные PostgreSQL
- `static_value` - статические файлы Django
- `media_value` - загруженные медиа файлы
- `frontend_value` - собранный frontend

### Данные

**ingredients.json** содержит 370+ ингредиентов с названиями и единицами измерения:
- Овощи, фрукты
- Мясо, рыба
- Крупы, макароны
- Специи, приправы
- Молочные продукты
- И многое другое

## Технологический стек

### Backend
- Python 3.11
- Django 4.2.7
- Django REST Framework 3.14.0
- Djoser 2.2.2 (auth)
- django-filter 23.5
- Pillow 10.1.0 (изображения)
- Gunicorn 21.2.0
- psycopg2-binary 2.9.9

### Database
- PostgreSQL 13

### Frontend (заготовка)
- React 18
- Node 18

### Infrastructure
- Docker
- Docker Compose
- Nginx 1.25

## Порты

- `80` - HTTP (Nginx)
- `5432` - PostgreSQL (только внутри Docker сети)
- `8000` - Gunicorn (только внутри Docker сети)

## Переменные окружения

См. `infra/.env.example` для полного списка.

Основные:
- `POSTGRES_DB` - имя базы данных
- `POSTGRES_USER` - пользователь БД
- `POSTGRES_PASSWORD` - пароль БД
- `SECRET_KEY` - секретный ключ Django
- `DEBUG` - режим отладки
- `ALLOWED_HOSTS` - разрешённые хосты

## Команды управления

```bash
# Запуск
docker compose up -d

# Остановка
docker compose down

# Логи
docker compose logs -f backend

# Команды Django
docker compose exec backend python manage.py <command>

# Загрузка ингредиентов
docker compose exec backend python manage.py load_ingredients data/ingredients.json

# Создание суперпользователя
docker compose exec backend python manage.py createsuperuser

# Миграции
docker compose exec backend python manage.py makemigrations
docker compose exec backend python manage.py migrate
```

## URL маршруты

### Backend API
- `/api/users/` - пользователи
- `/api/auth/` - аутентификация
- `/api/recipes/` - рецепты
- `/api/tags/` - теги
- `/api/ingredients/` - ингредиенты

### Админка
- `/admin/` - Django admin

### Короткие ссылки
- `/s/{short_link}/` - редирект на рецепт

### Статика и медиа
- `/static/` - статические файлы
- `/media/` - загруженные файлы

## Безопасность

- Пароли хешируются Django
- Token аутентификация
- CORS настроен
- Валидация данных на уровне сериализаторов
- Permissions для разграничения доступа
- SQL injection защита (ORM)

## Производительность

- Gunicorn для production
- Nginx для статики
- PostgreSQL индексы
- QuerySet оптимизация (select_related, prefetch_related)
- Пагинация для больших списков
- Docker volumes для персистентности

## Расширяемость

Архитектура позволяет легко:
- Добавлять новые модели
- Создавать новые API endpoints
- Расширять функционал существующих моделей
- Подключать дополнительные Django приложения
- Масштабировать через Docker

## Поддержка

Проект содержит полную документацию:
- README.md - основная документация
- QUICKSTART.md - быстрый старт
- CHECKLIST.md - чек-лист проверки
- docs/API.md - API документация
- docs/API_EXAMPLES.md - примеры использования
