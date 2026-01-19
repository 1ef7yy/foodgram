# Примеры использования API Foodgram

## Базовый URL
```
http://localhost/api
```

## 1. Регистрация и авторизация

### Регистрация нового пользователя
```bash
curl -X POST http://localhost/api/users/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "first_name": "Тест",
    "last_name": "Пользователь",
    "password": "testpass123"
  }'
```

### Получение токена
```bash
curl -X POST http://localhost/api/auth/token/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "testpass123"
  }'
```

Ответ:
```json
{
  "auth_token": "9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b"
}
```

**Сохраните токен для дальнейших запросов!**

## 2. Работа с профилем

### Получить текущего пользователя
```bash
curl -X GET http://localhost/api/users/me/ \
  -H "Authorization: Token YOUR_TOKEN"
```

### Установить аватар (base64)
```bash
curl -X PUT http://localhost/api/users/me/avatar/ \
  -H "Authorization: Token YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "avatar": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
  }'
```

### Удалить аватар
```bash
curl -X DELETE http://localhost/api/users/me/avatar/ \
  -H "Authorization: Token YOUR_TOKEN"
```

## 3. Теги и ингредиенты

### Получить все теги
```bash
curl -X GET http://localhost/api/tags/
```

### Получить тег по ID
```bash
curl -X GET http://localhost/api/tags/1/
```

### Поиск ингредиентов
```bash
# Поиск по началу названия
curl -X GET "http://localhost/api/ingredients/?name=капуста"
```

### Получить ингредиент по ID
```bash
curl -X GET http://localhost/api/ingredients/1/
```

## 4. Рецепты

### Получить список рецептов
```bash
# Все рецепты
curl -X GET http://localhost/api/recipes/

# С пагинацией
curl -X GET "http://localhost/api/recipes/?page=1&limit=6"

# Фильтр по автору
curl -X GET "http://localhost/api/recipes/?author=1"

# Фильтр по тегам (можно несколько)
curl -X GET "http://localhost/api/recipes/?tags=breakfast&tags=lunch"

# Только избранные
curl -X GET "http://localhost/api/recipes/?is_favorited=1" \
  -H "Authorization: Token YOUR_TOKEN"

# Только из списка покупок
curl -X GET "http://localhost/api/recipes/?is_in_shopping_cart=1" \
  -H "Authorization: Token YOUR_TOKEN"
```

### Получить рецепт по ID
```bash
curl -X GET http://localhost/api/recipes/1/
```

### Создать рецепт
```bash
curl -X POST http://localhost/api/recipes/ \
  -H "Authorization: Token YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "ingredients": [
      {"id": 1, "amount": 200},
      {"id": 5, "amount": 100}
    ],
    "tags": [1, 2],
    "image": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
    "name": "Салат Цезарь",
    "text": "Классический салат с курицей, листьями салата и пармезаном",
    "cooking_time": 15
  }'
```

### Обновить рецепт
```bash
curl -X PATCH http://localhost/api/recipes/1/ \
  -H "Authorization: Token YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Улучшенный салат Цезарь",
    "cooking_time": 20
  }'
```

### Удалить рецепт
```bash
curl -X DELETE http://localhost/api/recipes/1/ \
  -H "Authorization: Token YOUR_TOKEN"
```

## 5. Избранное

### Добавить в избранное
```bash
curl -X POST http://localhost/api/recipes/1/favorite/ \
  -H "Authorization: Token YOUR_TOKEN"
```

### Удалить из избранного
```bash
curl -X DELETE http://localhost/api/recipes/1/favorite/ \
  -H "Authorization: Token YOUR_TOKEN"
```

## 6. Список покупок

### Добавить в список покупок
```bash
curl -X POST http://localhost/api/recipes/1/shopping_cart/ \
  -H "Authorization: Token YOUR_TOKEN"
```

### Удалить из списка покупок
```bash
curl -X DELETE http://localhost/api/recipes/1/shopping_cart/ \
  -H "Authorization: Token YOUR_TOKEN"
```

### Скачать список покупок
```bash
curl -X GET http://localhost/api/recipes/download_shopping_cart/ \
  -H "Authorization: Token YOUR_TOKEN" \
  -o shopping_list.txt
```

## 7. Подписки

### Получить мои подписки
```bash
# Все подписки
curl -X GET http://localhost/api/users/subscriptions/ \
  -H "Authorization: Token YOUR_TOKEN"

# С ограничением рецептов
curl -X GET "http://localhost/api/users/subscriptions/?recipes_limit=3" \
  -H "Authorization: Token YOUR_TOKEN"
```

### Подписаться на пользователя
```bash
curl -X POST http://localhost/api/users/2/subscribe/ \
  -H "Authorization: Token YOUR_TOKEN"
```

### Отписаться от пользователя
```bash
curl -X DELETE http://localhost/api/users/2/subscribe/ \
  -H "Authorization: Token YOUR_TOKEN"
```

## 8. Короткие ссылки

### Получить короткую ссылку на рецепт
```bash
curl -X GET http://localhost/api/recipes/1/get-link/
```

Ответ:
```json
{
  "short-link": "http://localhost/s/a1b2c3d4e5"
}
```

### Переход по короткой ссылке (в браузере)
```
http://localhost/s/a1b2c3d4e5
```
Автоматически редиректит на `/recipes/1`

## 9. Выход

### Удалить токен (выход)
```bash
curl -X POST http://localhost/api/auth/token/logout/ \
  -H "Authorization: Token YOUR_TOKEN"
```

## Примечания

1. **Замените YOUR_TOKEN** на реальный токен, полученный при авторизации
2. **Base64 изображения** должны быть в формате `data:image/[тип];base64,[данные]`
3. **ID тегов и ингредиентов** берите из соответствующих endpoints
4. Все даты возвращаются в формате ISO 8601

## Тестирование через Postman

Импортируйте эти примеры в Postman как коллекцию для удобного тестирования API.

Создайте переменные окружения:
- `base_url`: `http://localhost/api`
- `token`: ваш токен после авторизации
