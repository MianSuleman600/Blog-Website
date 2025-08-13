from django.db import models
from django.contrib.auth.models import AbstractBaseUser
from .manager import UserManager

class CustomUser(AbstractBaseUser):
    username = models.CharField(max_length=30, unique=True)  # Ensure username is unique
    email = models.EmailField(max_length=255, unique=True)
    password = models.CharField(max_length=100)
    bio = models.TextField(blank=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    location = models.CharField(max_length=100, blank=True)
    is_admin = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)  # Ensure the user is active by default

    objects = UserManager()

    USERNAME_FIELD = 'username'  # Use username for authentication
    REQUIRED_FIELDS = ['email']

    def __str__(self):
        return self.username  # Display username
    
    def has_perm(self, perm, obj=None):
        return True

    def has_module_perms(self, app_label):
        return True

    @property
    def is_staff(self):
        return self.is_admin
