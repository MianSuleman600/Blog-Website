from django.urls import path,include
from .views import PostListCreate, PostRetrieveUpdateDestroy, CommentListCreate, ContactMessageCreate

urlpatterns = [
    path('posts/', PostListCreate.as_view(), name='post-list-create'),
    path('posts/<int:pk>/', PostRetrieveUpdateDestroy.as_view(), name='post-retrieve-update-destroy'),
    path('comments/', CommentListCreate.as_view(), name='comment-list-create'),
    path('contact/', ContactMessageCreate.as_view(), name='contact_message_create'),
    path('tinymce/', include('tinymce.urls')),
]
