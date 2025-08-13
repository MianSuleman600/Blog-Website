from django.urls import path
from .views import RegisterView, LoginView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from rest_framework.permissions import AllowAny

urlpatterns = [
    path('register/', RegisterView.as_view(permission_classes=[AllowAny]), name='register'),
   
    path('login/', LoginView.as_view(permission_classes=[AllowAny]), name='login'),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
