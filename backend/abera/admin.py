"""
Django admin for Abera models.
"""
from django.contrib import admin
from .models import Category, Product, Discount, InquiryLog


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'created_at']
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ['name']


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'category', 'price', 'is_discounted', 'views', 'created_at']
    list_filter = ['category', 'is_discounted']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}
    readonly_fields = ['views', 'created_at', 'updated_at']
    date_hierarchy = 'created_at'


@admin.register(Discount)
class DiscountAdmin(admin.ModelAdmin):
    list_display = ['id', 'category', 'percentage', 'fixed_amount', 'start_date', 'end_date']
    list_filter = ['category']


@admin.register(InquiryLog)
class InquiryLogAdmin(admin.ModelAdmin):
    list_display = ['id', 'product_slug', 'timestamp']
    readonly_fields = ['timestamp']
