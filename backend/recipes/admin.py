from django.contrib import admin
from django.utils.html import format_html

from .models import (
    Tag, Ingredient, Recipe, RecipeIngredient,
    Favorite, ShoppingCart
)


@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    """Админка тегов."""
    
    list_display = ('id', 'name', 'slug')
    search_fields = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Ingredient)
class IngredientAdmin(admin.ModelAdmin):
    """Админка ингредиентов."""
    
    list_display = ('id', 'name', 'measurement_unit')
    search_fields = ('name',)
    list_filter = ('measurement_unit',)


class RecipeIngredientInline(admin.TabularInline):
    """Инлайн для ингредиентов рецепта."""
    
    model = RecipeIngredient
    extra = 1
    min_num = 1


@admin.register(Recipe)
class RecipeAdmin(admin.ModelAdmin):
    """Админка рецептов."""
    
    list_display = (
        'id', 'name', 'author', 'cooking_time',
        'pub_date', 'favorites_count', 'image_preview'
    )
    list_filter = ('author', 'tags', 'pub_date')
    search_fields = ('name', 'author__username', 'author__email')
    filter_horizontal = ('tags',)
    readonly_fields = ('pub_date', 'favorites_count', 'image_preview')
    inlines = (RecipeIngredientInline,)
    
    def favorites_count(self, obj):
        """Количество добавлений в избранное."""
        return obj.favorites.count()
    favorites_count.short_description = 'В избранном'
    
    def image_preview(self, obj):
        """Превью изображения."""
        if obj.image:
            return format_html(
                '<img src="{}" style="max-height: 200px;"/>',
                obj.image.url
            )
        return '-'
    image_preview.short_description = 'Превью'


@admin.register(Favorite)
class FavoriteAdmin(admin.ModelAdmin):
    """Админка избранного."""
    
    list_display = ('id', 'user', 'recipe', 'added')
    search_fields = ('user__username', 'recipe__name')
    list_filter = ('added',)


@admin.register(ShoppingCart)
class ShoppingCartAdmin(admin.ModelAdmin):
    """Админка списка покупок."""
    
    list_display = ('id', 'user', 'recipe', 'added')
    search_fields = ('user__username', 'recipe__name')
    list_filter = ('added',)
