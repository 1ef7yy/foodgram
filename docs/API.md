# API Documentation - Foodgram

## Аутентификация

Проект использует Token-based аутентификацию. После получения токена его нужно передавать в заголовке каждого запроса:

```
Authorization: Token <your-token>
```

## Endpoints

### Регистрация и аутентификация

#### POST /api/users/
Регистрация нового пользователя.

**Request:**
```json
{
  "email": "user@example.com",
  "username": "username",
  "first_name": "Имя",
  "last_name": "Фамилия",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "email": "user@example.com",
  "id": 1,
  "username": "username",
  "first_name": "Имя",
  "last_name": "Фамилия"
}
```

#### POST /api/auth/token/login/
Получение токена авторизации.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "auth_token": "9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b"
}
```

#### POST /api/auth/token/logout/
Удаление токена (требуется авторизация).

**Response (204):** No content

### Пользователи

#### GET /api/users/
Список пользователей. Доступно всем.

**Query Parameters:**
- `page` - номер страницы
- `limit` - количество результатов на странице

**Response (200):**
```json
{
  "count": 100,
  "next": "http://localhost/api/users/?page=2",
  "previous": null,
  "results": [
    {
      "email": "user@example.com",
      "id": 1,
      "username": "username",
      "first_name": "Имя",
      "last_name": "Фамилия",
      "is_subscribed": false,
      "avatar": "http://localhost/media/users/avatars/avatar.jpg"
    }
  ]
}
```

#### GET /api/users/{id}/
Профиль пользователя. Доступно всем.

#### GET /api/users/me/
Текущий пользователь (требуется авторизация).

#### PUT /api/users/me/avatar/
Установка аватара (требуется авторизация).

**Request:**
```json
{
  "avatar": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAgMAAABieywaAAAACVBMVEUAAAD///9fX1/S0ecCAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNoAAAAggCByxOyYQAAAABJRU5ErkJggg=="
}
```

#### DELETE /api/users/me/avatar/
Удаление аватара (требуется авторизация).

### Подписки

#### GET /api/users/subscriptions/
Мои подписки (требуется авторизация).

**Query Parameters:**
- `page` - номер страницы
- `limit` - количество результатов
- `recipes_limit` - количество рецептов в выдаче

#### POST /api/users/{id}/subscribe/
Подписаться на пользователя (требуется авторизация).

#### DELETE /api/users/{id}/subscribe/
Отписаться от пользователя (требуется авторизация).

### Теги

#### GET /api/tags/
Список всех тегов. Доступно всем, без пагинации.

**Response (200):**
```json
[
  {
    "id": 1,
    "name": "Завтрак",
    "slug": "breakfast"
  }
]
```

#### GET /api/tags/{id}/
Получение тега по ID.

### Ингредиенты

#### GET /api/ingredients/
Список ингредиентов. Доступно всем, без пагинации.

**Query Parameters:**
- `name` - поиск по началу названия (регистронезависимый)

**Response (200):**
```json
[
  {
    "id": 1,
    "name": "Капуста",
    "measurement_unit": "г"
  }
]
```

#### GET /api/ingredients/{id}/
Получение ингредиента по ID.

### Рецепты

#### GET /api/recipes/
Список рецептов. Доступно всем.

**Query Parameters:**
- `page` - номер страницы
- `limit` - количество результатов
- `author` - ID автора
- `tags` - slug тегов (можно указать несколько)
- `is_favorited` - показать только избранные (1/0)
- `is_in_shopping_cart` - показать только из списка покупок (1/0)

**Response (200):**
```json
{
  "count": 100,
  "next": "http://localhost/api/recipes/?page=2",
  "previous": null,
  "results": [
    {
      "id": 1,
      "tags": [
        {
          "id": 1,
          "name": "Завтрак",
          "slug": "breakfast"
        }
      ],
      "author": {
        "email": "user@example.com",
        "id": 1,
        "username": "username",
        "first_name": "Имя",
        "last_name": "Фамилия",
        "is_subscribed": false,
        "avatar": null
      },
      "ingredients": [
        {
          "id": 1,
          "name": "Капуста",
          "measurement_unit": "г",
          "amount": 100
        }
      ],
      "is_favorited": false,
      "is_in_shopping_cart": false,
      "name": "Название рецепта",
      "image": "http://localhost/media/recipes/images/image.jpg",
      "text": "Описание рецепта",
      "cooking_time": 30
    }
  ]
}
```

#### POST /api/recipes/
Создание рецепта (требуется авторизация).

**Request:**
```json
{
  "ingredients": [
    {
      "id": 1,
      "amount": 100
    }
  ],
  "tags": [1, 2],
  "image": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAgMAAABieywaAAAACVBMVEUAAAD///9fX1/S0ecCAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNoAAAAggCByxOyYQAAAABJRU5ErkJggg==",
  "name": "Название рецепта",
  "text": "Описание рецепта",
  "cooking_time": 30
}
```

#### GET /api/recipes/{id}/
Получение рецепта по ID.

#### PATCH /api/recipes/{id}/
Обновление рецепта (требуется авторизация, только автор).

#### DELETE /api/recipes/{id}/
Удаление рецепта (требуется авторизация, только автор).

**Response (204):** No content

#### GET /api/recipes/{id}/get-link/
Получение короткой ссылки на рецепт.

**Response (200):**
```json
{
  "short-link": "http://localhost/s/a1b2c3d4e5"
}
```

#### POST /api/recipes/{id}/favorite/
Добавить рецепт в избранное (требуется авторизация).

**Response (201):**
```json
{
  "id": 1,
  "name": "Название рецепта",
  "image": "http://localhost/media/recipes/images/image.jpg",
  "cooking_time": 30
}
```

#### DELETE /api/recipes/{id}/favorite/
Удалить рецепт из избранного (требуется авторизация).

**Response (204):** No content

#### POST /api/recipes/{id}/shopping_cart/
Добавить рецепт в список покупок (требуется авторизация).

#### DELETE /api/recipes/{id}/shopping_cart/
Удалить рецепт из списка покупок (требуется авторизация).

#### GET /api/recipes/download_shopping_cart/
Скачать список покупок в формате .txt (требуется авторизация).

**Response (200):**
```
Список покупок:

• Капуста (г) — 200
• Морковь (г) — 150
• Соль (г) — 10
```

### Короткие ссылки

#### GET /s/{short_link}/
Редирект на страницу рецепта по короткой ссылке.

## Коды ошибок

- `200` - OK
- `201` - Created
- `204` - No Content
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Примеры ошибок

**400 Bad Request:**
```json
{
  "ingredients": [
    "Необходимо добавить хотя бы один ингредиент."
  ]
}
```

**401 Unauthorized:**
```json
{
  "detail": "Учетные данные не были предоставлены."
}
```

**404 Not Found:**
```json
{
  "detail": "Страница не найдена."
}
```
