from django.db import models
from tinymce.models import HTMLField
import bleach
from users.models import CustomUser  # Use CustomUser instead of User

class Post(models.Model):
    title = models.CharField(max_length=200)
    content = HTMLField()  # Rich text editor for post content
    image = models.ImageField(upload_to='post_images/', blank=True, null=True)
    author = models.ForeignKey(CustomUser, on_delete=models.CASCADE)  # Updated to CustomUser
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):
        # Sanitize the HTML content before saving
        allowed_tags = ['p', 'a', 'b', 'i', 'u', 'strong', 'em', 'ul', 'ol', 'li', 'br']
        self.content = bleach.clean(self.content, tags=allowed_tags, strip=True)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title

class Comment(models.Model):
    post = models.ForeignKey(Post, related_name='comments', on_delete=models.CASCADE)
    author = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='comments' , default=1)  # Updated to CustomUser
    content = models.TextField()

    def __str__(self):
        return f"Comment by {self.author.username} on {self.post.title}"

class ContactMessage(models.Model):
    name = models.CharField(max_length=255)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Message from {self.name} ({self.email})"
