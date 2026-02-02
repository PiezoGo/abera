"""
Management command to seed Abera with sample categories and products.
"""
from decimal import Decimal
from django.core.management.base import BaseCommand
from django.utils import timezone
from abera.models import Category, Product


class Command(BaseCommand):
    help = 'Seed database with 3 categories and 10 sample products'

    def handle(self, *args, **options):
        Category.objects.all().delete()
        Product.objects.all().delete()

        categories_data = [
            {'name': 'Dresses', 'slug': 'dresses', 'description': 'Elegant dresses for every occasion.'},
            {'name': 'Tops', 'slug': 'tops', 'description': 'Sophisticated tops and blouses.'},
            {'name': 'Outerwear', 'slug': 'outerwear', 'description': 'Coats and elegant outerwear.'},
        ]
        categories = []
        for c in categories_data:
            cat = Category.objects.create(**c)
            categories.append(cat)
            self.stdout.write(self.style.SUCCESS(f'Created category: {cat.name}'))

        products_data = [
            {'name': 'Royal Velvet Evening Gown', 'slug': 'royal-velvet-evening-gown', 'description': 'A stunning deep purple velvet evening gown with a fitted bodice and flowing skirt. One-of-a-kind piece sourced from local artisans.', 'price': Decimal('189.00'), 'category': categories[0]},
            {'name': 'Silk Midi Dress', 'slug': 'silk-midi-dress', 'description': 'Elegant silk midi dress in a classic cut. Perfect for brunch or afternoon events.', 'price': Decimal('145.00'), 'category': categories[0]},
            {'name': 'Lace Cocktail Dress', 'slug': 'lace-cocktail-dress', 'description': 'Delicate lace cocktail dress with a modest neckline. Unique find from local markets.', 'price': Decimal('165.00'), 'category': categories[0]},
            {'name': 'Floral Maxi Dress', 'slug': 'floral-maxi-dress', 'description': 'Flowing floral maxi dress with a soft silhouette. Ideal for summer gatherings.', 'price': Decimal('125.00'), 'category': categories[0]},
            {'name': 'Embroidered Blouse', 'slug': 'embroidered-blouse', 'description': 'Hand-embroidered blouse with intricate details. White fabric with subtle purple thread accents.', 'price': Decimal('89.00'), 'category': categories[1]},
            {'name': 'Satin Wrap Top', 'slug': 'satin-wrap-top', 'description': 'Luxurious satin wrap top in deep purple. Pairs beautifully with tailored trousers.', 'price': Decimal('78.00'), 'category': categories[1]},
            {'name': 'Classic White Blouse', 'slug': 'classic-white-blouse', 'description': 'Timeless white blouse with pearl buttons. A wardrobe essential with royal elegance.', 'price': Decimal('72.00'), 'category': categories[1]},
            {'name': 'Wool Blend Coat', 'slug': 'wool-blend-coat', 'description': 'Elegant wool blend coat in deep indigo. Single-breasted with gold-tone buttons.', 'price': Decimal('245.00'), 'category': categories[2]},
            {'name': 'Velvet Blazer', 'slug': 'velvet-blazer', 'description': 'Structured velvet blazer in royal purple. Perfect for layering over dresses or tops.', 'price': Decimal('158.00'), 'category': categories[2]},
            {'name': 'Cashmere Wrap', 'slug': 'cashmere-wrap', 'description': 'Soft cashmere wrap in a rich purple hue. Lightweight yet warm for transitional seasons.', 'price': Decimal('132.00'), 'category': categories[2]},
        ]

        for p in products_data:
            product = Product.objects.create(**p)
            self.stdout.write(self.style.SUCCESS(f'Created product: {product.name}'))

        self.stdout.write(self.style.SUCCESS('Seed complete: 3 categories, 10 products.'))
