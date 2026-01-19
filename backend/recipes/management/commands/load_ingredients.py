import json
from django.core.management.base import BaseCommand
from recipes.models import Ingredient


class Command(BaseCommand):
    help = 'Загрузка ингредиентов из JSON файла'

    def add_arguments(self, parser):
        parser.add_argument(
            'file_path',
            type=str,
            nargs='?',
            default='data/ingredients.json',
            help='Путь к JSON файлу с ингредиентами'
        )

    def handle(self, *args, **options):
        file_path = options['file_path']
        
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                ingredients = json.load(f)
            
            created_count = 0
            for item in ingredients:
                _, created = Ingredient.objects.get_or_create(
                    name=item['name'],
                    measurement_unit=item['measurement_unit']
                )
                if created:
                    created_count += 1
            
            total_count = Ingredient.objects.count()
            self.stdout.write(
                self.style.SUCCESS(
                    f'Загрузка завершена!\n'
                    f'Создано новых ингредиентов: {created_count}\n'
                    f'Всего ингредиентов в базе: {total_count}'
                )
            )
        
        except FileNotFoundError:
            self.stdout.write(
                self.style.ERROR(f'Файл не найден: {file_path}')
            )
        except json.JSONDecodeError:
            self.stdout.write(
                self.style.ERROR(f'Ошибка декодирования JSON в файле: {file_path}')
            )
        except Exception as e:
            self.stdout.write(
                self.style.ERROR(f'Ошибка при загрузке: {str(e)}')
            )
