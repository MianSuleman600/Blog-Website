from rest_framework import serializers
from .models import Post, Comment, ContactMessage
from users.models import CustomUser

class CustomUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ['id', 'username', 'email']

class CommentSerializer(serializers.ModelSerializer):
    author = CustomUserSerializer(read_only=True)
    author_id = serializers.PrimaryKeyRelatedField(
        queryset=CustomUser.objects.all(), source='author', write_only=True
    )
    post_id = serializers.PrimaryKeyRelatedField(
        queryset=Post.objects.all(), source='post', write_only=True
    )

    class Meta:
        model = Comment
        fields = ['id', 'content', 'author', 'author_id', 'post_id']


class PostSerializer(serializers.ModelSerializer):
    comments = CommentSerializer(many=True, read_only=True)
    new_comments = serializers.ListField(
        child=serializers.DictField(), write_only=True, required=False
    )

    class Meta:
        model = Post
        fields = [
            'id', 'title', 'content', 'image', 'author', 'created_at',
            'comments', 'new_comments'
        ]

    def update(self, instance, validated_data):
        print(f"Received PATCH request for post ID: {instance.id}")
        print("Request data:", self.context['request'].data)

        # Extract new comments
        new_comments = validated_data.pop('new_comments', [])
        print("This is Update Serializer - New comments data:", new_comments)

        # Update the post instance with the rest of the validated data
        instance = super().update(instance, validated_data)
        print("Updated post instance:", instance)
        print("This is instance id:", instance.id)

        # Process each new comment
        comment_errors = []
        for comment_data in new_comments:
            # Convert IDs to integers
            comment_data['post'] = int(instance.id)  # Ensure post ID is an integer
            comment_data['author'] = int(comment_data.get('author', 0))  # Ensure author ID is an integer
            
            print("Processing comment data:", comment_data)
            print("Set post ID in comment data:", comment_data['post'])
            print("Set author ID in comment data:", comment_data['author'])

            # Validate and save the comment
            comment_serializer = CommentSerializer(data=comment_data, context=self.context)
            print("Comment serializer initialized with data:", comment_serializer.initial_data)
            print("Is comment serializer valid?", comment_serializer.is_valid())
            if comment_serializer.is_valid():
                comment_serializer.save()
                print("Comment saved successfully:", comment_serializer.data)
            else:
                print("Comment serializer errors:", comment_serializer.errors)
                comment_errors.append(comment_serializer.errors)

        if comment_errors:
            print("Comment errors encountered:", comment_errors)
            raise serializers.ValidationError({"comments_errors": comment_errors})
        
        print("Returning updated post instance:", instance)

        return instance

class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['name', 'email', 'message']
