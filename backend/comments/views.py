from rest_framework import generics
from django.utils import timezone

from .models import Comment
from .serializers import CommentReadSerializer, CommentWriteSerializer


class CommentListCreateView(generics.ListCreateAPIView):
    queryset = Comment.objects.all()

    def get_serializer_class(self):
        if self.request.method == "POST":
            return CommentWriteSerializer
        return CommentReadSerializer

    def perform_create(self, serializer):
        serializer.save(author="Admin", date=timezone.now())


class CommentDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Comment.objects.all()

    def get_serializer_class(self):
        if self.request.method in ["PUT", "PATCH"]:
            return CommentWriteSerializer
        return CommentReadSerializer