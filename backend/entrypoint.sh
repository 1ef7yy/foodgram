#!/bin/bash

echo "Waiting for PostgreSQL..."
while ! nc -z db 5432; do
  sleep 0.1
done
echo "PostgreSQL started"

echo "Running migrations..."
python manage.py migrate --noinput

echo "Collecting static files..."
python manage.py collectstatic --noinput

echo "Creating superuser if not exists..."
python manage.py shell << END
from django.contrib.auth import get_user_model
User = get_user_model()
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@admin.com', 'admin')
    print('Superuser created.')
else:
    print('Superuser already exists.')
END

echo "Loading ingredients..."
python manage.py load_ingredients /app/data/ingredients.json || echo "Ingredients already loaded or file not found"

echo "Starting Gunicorn..."
exec gunicorn foodgram.wsgi:application --bind 0.0.0.0:8000
