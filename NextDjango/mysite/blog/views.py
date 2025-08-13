from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from .models import Post, Comment, ContactMessage
from .serializers import PostSerializer, CommentSerializer, ContactMessageSerializer
from rest_framework_simplejwt.authentication import JWTAuthentication


class PostListCreate(APIView):
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]

    def get(self, request, *args, **kwargs):
        # Print the JWT token for debugging
        auth_header = request.headers.get('Authorization')
        if auth_header:
            token = auth_header.split(' ')[1]  # Extract the token part from "Bearer <token>"
            print(f"Received JWT token: {token}")
        else:
            print("No Authorization header present.")

        # To further verify the token's validity
        try:
            # Decode the token using JWTAuthentication
            jwt_auth = JWTAuthentication()
            validated_token = jwt_auth.get_validated_token(token)
            print(f"Validated Token Payload: {validated_token.payload}")
        except Exception as e:
            print(f"Error validating token: {e}")
            print("Invalid token.")
            return Response({"detail": "Invalid token"}, status=status.HTTP_401_UNAUTHORIZED)

        # Continue with your existing logic
        queryset = Post.objects.all().order_by('-created_at')
        serializer = PostSerializer(queryset, many=True)
        return Response(serializer.data)
    

class PostRetrieveUpdateDestroy(APIView):
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]

    def get_object(self, pk):
        try:
            return Post.objects.get(pk=pk)
        except Post.DoesNotExist:
            return Response({"detail": "Not found."}, status=status.HTTP_404_NOT_FOUND)

    def get(self, request, pk, *args, **kwargs):
        auth_header = request.headers.get('Authorization')
        if auth_header:
            token = auth_header.split(' ')[1]
            print(f"Received JWT token: {token}")
        else:
            print("No Authorization header present.")

        try:
            jwt_auth = JWTAuthentication()
            validated_token = jwt_auth.get_validated_token(token)
            print(f"Validated Token Payload: {validated_token.payload}")
        except Exception as e:
            print(f"Error validating token: {e}")
            print("Invalid token.")
            return Response({"detail": "Invalid token"}, status=status.HTTP_401_UNAUTHORIZED)
            
        post = self.get_object(pk)
        serializer = PostSerializer(post)
        return Response(serializer.data)

    def patch(self, request, pk, *args, **kwargs):
        post = self.get_object(pk)
        serializer = PostSerializer(post, data=request.data, partial=True)
        
        if serializer.is_valid():
            serializer.save()
            # Handle new comments if any
            new_comments = request.data.get('new_comments', [])
            for comment_data in new_comments:
                comment_data['post'] = post.id  # Ensure post ID is set
                if 'author' not in comment_data:
                    comment_data['author'] = request.user.id  # Set to current user ID
                comment_serializer = CommentSerializer(data=comment_data)
                if comment_serializer.is_valid():
                    comment_serializer.save()
                else:
                    return Response(comment_serializer.errors, status=status.HTTP_400_BAD_REQUEST)
            
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk, *args, **kwargs):
        post = self.get_object(pk)
        post.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class CommentListCreate(APIView):
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]

    def get(self, request, *args, **kwargs):
        comments = Comment.objects.all()
        serializer = CommentSerializer(comments, many=True)
        return Response(serializer.data)

    def post(self, request, *args, **kwargs):
        serializer = CommentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(author=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ContactMessageCreate(APIView):
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]

    def post(self, request, *args, **kwargs):
        serializer = ContactMessageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({'message': 'Message received!'}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
