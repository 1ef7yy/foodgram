from rest_framework import permissions


class IsAuthorOrReadOnly(permissions.BasePermission):
    """Разрешение для автора объекта или только чтение."""
    
    def has_object_permission(self, request, view, obj):
        return (
            request.method in permissions.SAFE_METHODS
            or obj.author == request.user
        )


class IsAuthenticatedOrReadCreateOnly(permissions.BasePermission):
    """Разрешение для создания/чтения всем, изменение только авторизованным."""
    
    def has_permission(self, request, view):
        return (
            request.method in ['GET', 'POST']
            or request.user.is_authenticated
        )
