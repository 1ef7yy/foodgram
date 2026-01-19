# Проект Foodgram - «Продуктовый помощник»

## Описание проекта

Foodgram - это сайт, на котором пользователи могут публиковать свои рецепты, добавлять чужие рецепты в избранное и подписываться на публикации других авторов. Зарегистрированным пользователям также доступен сервис «Список покупок», который позволяет создавать список продуктов для приготовления выбранных блюд.

## Технологии

- **Backend**: Python 3.11, Django 4.2, Django REST Framework 3.14
- **База данных**: PostgreSQL 13
- **Frontend**: React 18
- **Web-сервер**: Nginx
- **Контейнеризация**: Docker, Docker Compose
- **Аутентификация**: Token-based authentication (Djoser)

## Основные возможности

### Для всех пользователей:
- Просмотр рецептов на главной странице
- Просмотр отдельных рецептов
- Просмотр страниц пользователей
- Фильтрация рецептов по тегам
- Регистрация и авторизация

### Для авторизованных пользователей:
- Создание, редактирование и удаление своих рецептов
- Добавление рецептов в избранное
- Добавление рецептов в список покупок
- Скачивание списка покупок в формате .txt
- Подписка на авторов рецептов
- Изменение пароля и аватара

### Для администраторов:
- Полный доступ к админ-панели Django
- Управление пользователями, рецептами, тегами и ингредиентами
- Поиск и фильтрация по всем сущностям

## Установка и запуск

### Требования
- Docker
- Docker Compose

### Запуск проекта

1. Клонируйте репозиторий:
```bash
git clone <ваш-репозиторий>
cd foodgram
```

2. Создайте файл `.env` в папке `infra/`:
```bash
cd infra
cp .env.example .env
```

3. Отредактируйте `.env` файл, установив свои значения:
```env
# PostgreSQL
POSTGRES_DB=foodgram
POSTGRES_USER=foodgram_user
POSTGRES_PASSWORD=your_secure_password
DB_HOST=db
DB_PORT=5432

# Django
SECRET_KEY=your-secret-key-here
DEBUG=False
ALLOWED_HOSTS=localhost,127.0.0.1,your-domain.com
```

4. Запустите проект:
```bash
docker compose up -d
```

5. Проект будет доступен по адресу: `http://localhost`

### Первоначальная настройка

После первого запуска автоматически:
- Применятся миграции БД
- Соберется статика
- Создастся суперпользователь (admin/admin@admin.com/admin)

### Загрузка данных

Для загрузки ингредиентов в базу данных выполните:
```bash
docker compose exec backend python manage.py shell
```

Затем в Python shell:
```python
import json
from recipes.models import Ingredient

with open('/app/data/ingredients.json', 'r', encoding='utf-8') as f:
    ingredients = json.load(f)
    for item in ingredients:
        Ingredient.objects.get_or_create(
            name=item['name'],
            measurement_unit=item['measurement_unit']
        )
print(f"Загружено {Ingredient.objects.count()} ингредиентов")
exit()
```

### Создание тегов

Войдите в админ-панель: `http://localhost/admin/` (admin/admin) и создайте несколько тегов, например:
- Завтрак (slug: breakfast)
- Обед (slug: lunch)
- Ужин (slug: dinner)
- Десерт (slug: dessert)

## API Endpoints

### Пользователи
- `POST /api/users/` - регистрация
- `POST /api/auth/token/login/` - получение токена
- `POST /api/auth/token/logout/` - удаление токена
- `GET /api/users/` - список пользователей
- `GET /api/users/{id}/` - профиль пользователя
- `GET /api/users/me/` - текущий пользователь
- `PUT /api/users/me/avatar/` - установка аватара
- `DELETE /api/users/me/avatar/` - удаление аватара

### Рецепты
- `GET /api/recipes/` - список рецептов
- `POST /api/recipes/` - создание рецепта
- `GET /api/recipes/{id}/` - получение рецепта
- `PATCH /api/recipes/{id}/` - обновление рецепта
- `DELETE /api/recipes/{id}/` - удаление рецепта
- `GET /api/recipes/{id}/get-link/` - получение короткой ссылки
- `POST /api/recipes/{id}/favorite/` - добавить в избранное
- `DELETE /api/recipes/{id}/favorite/` - удалить из избранного
- `POST /api/recipes/{id}/shopping_cart/` - добавить в список покупок
- `DELETE /api/recipes/{id}/shopping_cart/` - удалить из списка покупок
- `GET /api/recipes/download_shopping_cart/` - скачать список покупок

### Подписки
- `GET /api/users/subscriptions/` - мои подписки
- `POST /api/users/{id}/subscribe/` - подписаться
- `DELETE /api/users/{id}/subscribe/` - отписаться

### Теги и ингредиенты
- `GET /api/tags/` - список тегов
- `GET /api/tags/{id}/` - получение тега
- `GET /api/ingredients/` - список ингредиентов (с фильтрацией по name)
- `GET /api/ingredients/{id}/` - получение ингредиента

## Структура проекта

```
foodgram/
├── backend/               # Django приложение
│   ├── foodgram/         # Настройки проекта
│   ├── users/            # Приложение пользователей
│   ├── recipes/          # Приложение рецептов
│   ├── api/              # API приложение
│   ├── Dockerfile        # Docker образ для backend
│   ├── requirements.txt  # Python зависимости
│   └── entrypoint.sh     # Скрипт запуска
├── frontend/             # React приложение
│   ├── Dockerfile        # Docker образ для frontend
│   └── package.json      # Node зависимости
├── infra/                # Инфраструктура
│   ├── docker-compose.yml
│   ├── nginx.conf        # Конфигурация Nginx
│   └── .env.example      # Пример переменных окружения
├── data/                 # Данные
│   └── ingredients.json  # Список ингредиентов
└── README.md
```

## Примеры запросов к API

### Регистрация пользователя
```bash
curl -X POST http://localhost/api/users/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "username",
    "first_name": "Имя",
    "last_name": "Фамилия",
    "password": "password123"
  }'
```

### Получение токена
```bash
curl -X POST http://localhost/api/auth/token/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Создание рецепта
```bash
curl -X POST http://localhost/api/recipes/ \
  -H "Authorization: Token <your-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "ingredients": [
      {"id": 1, "amount": 100},
      {"id": 2, "amount": 50}
    ],
    "tags": [1, 2],
    "image": "data:image/png;base64,<base64-image>",
    "name": "Название рецепта",
    "text": "Описание рецепта",
    "cooking_time": 30
  }'
```

## Разработка

### Локальная разработка без Docker

1. Создайте виртуальное окружение:
```bash
cd backend
python -m venv venv
source venv/bin/activate  # для Linux/Mac
# или
venv\Scripts\activate  # для Windows
```

2. Установите зависимости:
```bash
pip install -r requirements.txt
```

3. Примените миграции:
```bash
python manage.py migrate
```

4. Создайте суперпользователя:
```bash
python manage.py createsuperuser
```

5. Запустите сервер разработки:
```bash
python manage.py runserver
```

## Автор

Проект выполнен в рамках обучения в Яндекс.Практикум

## Лицензия

MIT
