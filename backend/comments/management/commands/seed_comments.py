import json
from pathlib import Path

from django.core.management.base import BaseCommand
from django.utils.dateparse import parse_datetime

from comments.models import Comment


class Command(BaseCommand):
    help = "Seed comments from a JSON file"

    def add_arguments(self, parser):
        parser.add_argument(
            "--file",
            type=str,
            required=True,
            help="Path to the comments JSON file",
        )

    def handle(self, *args, **options):
        file_path = Path(options["file"])

        with open(file_path, "r", encoding="utf-8") as f:
            data = json.load(f)

        Comment.objects.all().delete()

        for item in data["comments"]:
            Comment.objects.create(
                id=int(item["id"]),
                author=item["author"],
                text=item["text"],
                date=parse_datetime(item["date"]),
                likes=item["likes"],
                image=item.get("image", "") or "",
            )

        self.stdout.write(
            self.style.SUCCESS(f"Seeded {len(data['comments'])} comments.")
        )