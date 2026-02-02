"""
URL routing for Abera API.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .views import (
    CategoryViewSet,
    ProductViewSet,
    DiscountViewSet,
    SitemapAPIView,
    AnalyticsAPIView,
    LogInquiryAPIView,
    ConfigAPIView,
)

router = DefaultRouter()
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'products', ProductViewSet, basename='product')
router.register(r'discounts', DiscountViewSet, basename='discount')

urlpatterns = [
    path('', include(router.urls)),
    path('auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('sitemap/', SitemapAPIView.as_view(), name='sitemap'),
    path('analytics/', AnalyticsAPIView.as_view(), name='analytics'),
    path('log-inquiry/', LogInquiryAPIView.as_view(), name='log_inquiry'),
    path('config/', ConfigAPIView.as_view(), name='config'),
]
