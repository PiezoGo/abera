"""
Django REST Framework views for Abera API.
"""
from django.conf import settings
from django.db.models import F, Sum
from rest_framework import viewsets, status, filters
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated, AllowAny
from django_filters.rest_framework import DjangoFilterBackend

from .models import Category, Product, Discount, InquiryLog
from .serializers import (
    CategorySerializer,
    ProductListSerializer,
    ProductDetailSerializer,
    ProductWriteSerializer,
    DiscountSerializer,
    InquiryLogSerializer,
)


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = 'slug'
    lookup_url_kwarg = 'slug'
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description']
    ordering_fields = ['name', 'created_at']
    ordering = ['name']

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]
        return [IsAuthenticated()]


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.select_related('category').all()
    lookup_field = 'slug'
    lookup_url_kwarg = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category__slug']
    search_fields = ['name', 'description']
    ordering_fields = ['price', 'created_at', 'name']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.action == 'list':
            return ProductListSerializer
        if self.action in ['create', 'update', 'partial_update']:
            return ProductWriteSerializer
        return ProductDetailSerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]
        return [IsAuthenticated()]

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        Product.objects.filter(pk=instance.pk).update(views=F('views') + 1)
        instance.refresh_from_db()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    def get_queryset(self):
        qs = super().get_queryset()
        sort = self.request.query_params.get('sort', '')
        if sort == 'price_asc':
            return qs.order_by('price')
        if sort == 'price_desc':
            return qs.order_by('-price')
        if sort == 'newest':
            return qs.order_by('-created_at')
        if sort == 'name':
            return qs.order_by('name')
        return qs


class DiscountViewSet(viewsets.ModelViewSet):
    queryset = Discount.objects.select_related('category').all()
    serializer_class = DiscountSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [filters.OrderingFilter]
    ordering = ['-start_date']


class SitemapAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        base = getattr(settings, 'SITE_BASE_URL', request.build_absolute_uri('/').rstrip('/'))
        if base.endswith('/api') or '/api' in base:
            base = base.split('/api')[0].rstrip('/')
        lines = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            f'  <url><loc>{base}/</loc><priority>1.0</priority></url>',
            f'  <url><loc>{base}/about</loc><priority>0.8</priority></url>',
            f'  <url><loc>{base}/contact</loc><priority>0.8</priority></url>',
            f'  <url><loc>{base}/faq</loc><priority>0.8</priority></url>',
        ]
        for cat in Category.objects.all():
            lines.append(f'  <url><loc>{base}/categories/{cat.slug}</loc><priority>0.9</priority></url>')
        for p in Product.objects.all():
            lastmod = p.updated_at.strftime('%Y-%m-%d') if p.updated_at else ''
            lastmod_tag = f'<lastmod>{lastmod}</lastmod>' if lastmod else ''
            lines.append(f'  <url><loc>{base}/products/{p.slug}</loc>{lastmod_tag}<priority>0.8</priority></url>')
        lines.append('</urlset>')
        return Response('\n'.join(lines), content_type='application/xml')


class AnalyticsAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        total_products = Product.objects.count()
        total_categories = Category.objects.count()
        total_views = Product.objects.aggregate(s=Sum('views'))['s'] or 0
        recent_inquiries = InquiryLog.objects.count()
        return Response({
            'total_products': total_products,
            'total_categories': total_categories,
            'total_views': total_views,
            'recent_inquiries': recent_inquiries,
        })


class LogInquiryAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = InquiryLogSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ConfigAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({
            'whatsapp_number': getattr(settings, 'WHATSAPP_NUMBER', '+1234567890'),
        })
