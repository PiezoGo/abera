"""
Django REST Framework serializers for Abera API.
"""
from rest_framework import serializers
from django.conf import settings
from .models import Category, Product, Discount, InquiryLog


class CategorySerializer(serializers.ModelSerializer):
    product_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'created_at', 'product_count']
        read_only_fields = ['slug', 'created_at']

    def get_product_count(self, obj):
        return obj.products.count()


class ProductListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    effective_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'description', 'price', 'effective_price',
            'image', 'image_url', 'category', 'category_name', 'is_discounted',
            'discount_percentage', 'discount_fixed', 'discount_start', 'discount_end',
            'views', 'created_at', 'updated_at',
        ]
        read_only_fields = ['slug', 'views', 'created_at', 'updated_at']

    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None


class ProductDetailSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    effective_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'description', 'price', 'effective_price',
            'image', 'image_url', 'category', 'category_name', 'is_discounted',
            'discount_percentage', 'discount_fixed', 'discount_start', 'discount_end',
            'views', 'created_at', 'updated_at',
        ]
        read_only_fields = ['slug', 'views', 'created_at', 'updated_at']

    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None


class ProductWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'description', 'price', 'image', 'category',
            'is_discounted', 'discount_percentage', 'discount_fixed',
            'discount_start', 'discount_end',
        ]
        read_only_fields = ['slug']

    def to_representation(self, instance):
        return ProductDetailSerializer(instance, context=self.context).data


class DiscountSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = Discount
        fields = ['id', 'category', 'category_name', 'percentage', 'fixed_amount', 'start_date', 'end_date', 'created_at']
        read_only_fields = ['created_at']


class InquiryLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = InquiryLog
        fields = ['id', 'product_slug', 'timestamp', 'metadata']
