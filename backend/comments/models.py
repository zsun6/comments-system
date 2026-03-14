from django.db import models

# Create your models here.
class Comment(models.Model):
    author = models.CharField(max_length=100)
    text = models.TextField()
    date = models.DateTimeField()
    likes = models.PositiveIntegerField(default=0)
    image = models.URLField(blank=True, default="")

    class Meta:
        ordering = ["date", "id"]

    def __str__(self):
        return f"{self.author}: {self.text[:40]}"