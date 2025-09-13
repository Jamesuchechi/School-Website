from rest_framework import generics, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from rest_framework.views import APIView
from django.db import models
from django.db.models import Q, Prefetch
from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from django.utils.crypto import get_random_string
import json
import hashlib
import hmac
import requests
import base64
from newspaper import Article, ArticleException 
from .utils import paystack_initialize_payment, paystack_verify_transaction, paystack_create_refund
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from django.core.cache import cache
from decimal import Decimal
from django.conf import settings
from .models import (
    Course, Category, Teacher, Event, BlogPost, Product, SiteSettings,Order, Payment,
    FAQ, AboutPage, PrivacyPolicy, TermsPolicy, Documentation, GalleryImage, Review
)

from .serializers import (
    CourseListSerializer, CourseDetailSerializer, CategoryListSerializer,
    TeacherListSerializer, TeacherDetailSerializer, EventListSerializer,
    EventDetailSerializer, BlogPostListSerializer, BlogPostDetailSerializer,
    ProductListSerializer, ProductDetailSerializer, SiteSettingsSerializer,
    AboutPageSerializer, ContactMessageSerializer, FAQSerializer,
    PrivacyPolicySerializer, TermsPolicySerializer, DocumentationSerializer,
    GalleryImageSerializer, SupportTicketSerializer, OrderSerializer, PaymentSerializer
)

class StandardResultsSetPagination(PageNumberPagination):
    page_size = 12
    page_size_query_param = 'page_size'
    max_page_size = 100

class HomePageAPIView(generics.GenericAPIView):
    """Optimized homepage data API"""
    
    def get(self, request):
        # Cache homepage data for 15 minutes
        cache_key = 'homepage_data'
        cached_data = cache.get(cache_key)
        
        if cached_data:
            return Response(cached_data)
        
        # Featured courses (only essential fields)
        featured_courses = Course.objects.filter(
            status='published', is_featured=True
        ).select_related('category', 'teacher__user').only(
            'id', 'title', 'slug', 'short_description', 'thumbnail',
            'rating', 'total_reviews', 'enrolled_count', 'likes_count',
            'difficulty', 'duration_hours', 'is_free', 'price', 'discount_price',
            'category__name', 'teacher__user__first_name', 'teacher__user__last_name'
        )[:6]
        
        # Categories for carousel
        categories = Category.objects.filter(is_active=True).only(
            'id', 'name', 'slug', 'icon', 'color'
        )[:6]
        
        # Upcoming events
        upcoming_events = Event.objects.filter(
            start_date__gt=timezone.now()
        ).only(
            'id', 'title', 'slug', 'short_description', 'location',
            'start_date', 'end_date'
        ).order_by('start_date')[:3]
        
        # Featured teachers
        featured_teachers = Teacher.objects.filter(
            is_featured=True
        ).select_related('user').only(
            'id', 'position', 'rating', 'total_students',
            'user__first_name', 'user__last_name', 'user__avatar'
        )[:4]
        
        # Featured products
        featured_products = Product.objects.filter(
            is_featured=True, is_available=True
        ).only(
            'id', 'title', 'slug', 'short_description', 'image',
            'author', 'price', 'discount_price'
        )[:4]
        
        # Latest blog posts
        blog_response = requests.get('https://saurav.tech/NewsAPI/top-headlines/category/technology/us.json')
        articles = blog_response.json().get('articles', [])[:4]
        latest_posts_data = [
            {
                'id': i,
                'title': art['title'],
                'slug': base64.urlsafe_b64encode(art['url'].encode()).decode(),  # Encode URL as slug
                'excerpt': art['description'],
                'featured_image': art['urlToImage'],
                'published_at': art['publishedAt'],
                'author': art['author'] or art['source']['name']
            } for i, art in enumerate(articles)
        ]
        
        data = {
            'featured_courses': CourseListSerializer(featured_courses, many=True).data,
            'categories': CategoryListSerializer(categories, many=True).data,
            'upcoming_events': EventListSerializer(upcoming_events, many=True).data,
            'featured_teachers': TeacherListSerializer(featured_teachers, many=True).data,
            'featured_products': ProductListSerializer(featured_products, many=True).data,
            'latest_posts': BlogPostListSerializer(latest_posts_data, many=True).data,
        }
        
        # Cache for 15 minutes
        cache.set(cache_key, data, 60 * 15)
        
        return Response(data)


class CourseListAPIView(generics.ListAPIView):
    """Optimized course listing with filtering and pagination"""
    serializer_class = CourseListSerializer
    pagination_class = StandardResultsSetPagination
    
    def get(self, request, *args, **kwargs):
        # Cache based on params
        params_hash = hashlib.md5(str(request.query_params).encode()).hexdigest()
        cache_key = f'course_list_{params_hash}'
        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)
        
        response = super().get(request, *args, **kwargs)
        cache.set(cache_key, response.data, 60 * 15)  # 15 min
        return response
    
    def get_queryset(self):
        queryset = Course.objects.filter(status='published').select_related(
            'category', 'teacher__user'
        ).only(
            'id', 'title', 'slug', 'short_description', 'thumbnail',
            'rating', 'total_reviews', 'enrolled_count', 'likes_count',
            'difficulty', 'duration_hours', 'is_free', 'price', 'discount_price',
            'category__name', 'teacher__user__first_name', 'teacher__user__last_name',
            'teacher__user__avatar'
        )
        
        # Filtering
        category = self.request.query_params.get('category')
        difficulty = self.request.query_params.get('difficulty')
        is_free = self.request.query_params.get('is_free')
        search = self.request.query_params.get('search')
        
        if category:
            queryset = queryset.filter(category__slug=category)
        if difficulty:
            queryset = queryset.filter(difficulty=difficulty)
        if is_free is not None:
            queryset = queryset.filter(is_free=is_free.lower() == 'true')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | 
                Q(short_description__icontains=search) |
                Q(teacher__user__first_name__icontains=search) |
                Q(teacher__user__last_name__icontains=search)
            )
        
        # Ordering
        ordering = self.request.query_params.get('ordering', '-created_at')
        if ordering in ['rating', '-rating', 'enrolled_count', '-enrolled_count', 'created_at', '-created_at']:
            queryset = queryset.order_by(ordering)
        
        return queryset

class CourseDetailAPIView(generics.RetrieveAPIView):
    """Detailed course view with related data"""
    serializer_class = CourseDetailSerializer
    lookup_field = 'slug'

    def get(self, request, *args, **kwargs):
        cache_key = f'course_detail_{self.kwargs["slug"]}'
        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)
        
        response = super().get(request, *args, **kwargs)
        cache.set(cache_key, response.data, 60 * 30)  # 30 min
        return response
    
    def get_queryset(self):
        return Course.objects.filter(status='published').select_related(
            'category', 'teacher__user'
        ).prefetch_related(
            'lectures',
            Prefetch('reviews', queryset=Review.objects.select_related('user').order_by('-created_at')[:3])
        )

class CategoryListAPIView(generics.ListAPIView):
    """Category listing"""
    serializer_class = CategoryListSerializer
    queryset = Category.objects.filter(is_active=True)
    pagination_class = StandardResultsSetPagination  # ✅ Add this

    def get(self, request, *args, **kwargs):
        cache_key = 'category_list'
        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)
        
        response = super().get(request, *args, **kwargs)
        cache.set(cache_key, response.data, 60 * 30)  # 30 min
        return response
    
    def get_queryset(self):
        return Category.objects.filter(is_active=True)


class TeacherListAPIView(generics.ListAPIView):
    """Teacher listing with pagination"""
    serializer_class = TeacherListSerializer
    pagination_class = StandardResultsSetPagination
        
    def get(self, request, *args, **kwargs):
        params_hash = hashlib.md5(str(request.query_params).encode()).hexdigest()
        cache_key = f'teacher_list_{params_hash}'
        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)
        
        response = super().get(request, *args, **kwargs)
        cache.set(cache_key, response.data, 60 * 15)
        return response
    
    def get_queryset(self):
        return Teacher.objects.select_related('user').only(
            'id', 'position', 'rating', 'total_students',
            'user__first_name', 'user__last_name', 'user__avatar'
        ).order_by('-is_featured', '-rating')

class TeacherDetailAPIView(generics.RetrieveAPIView):
    """Teacher detail view"""
    serializer_class = TeacherDetailSerializer
    lookup_field = 'id'

    def get(self, request, *args, **kwargs):
        cache_key = f'teacher_detail_{self.kwargs["id"]}'
        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)
        
        response = super().get(request, *args, **kwargs)
        cache.set(cache_key, response.data, 60 * 30)
        return response
    
    def get_queryset(self):
        return Teacher.objects.select_related('user')

class EventListAPIView(generics.ListAPIView):
    """Event listing"""
    serializer_class = EventListSerializer
    pagination_class = StandardResultsSetPagination

    def get(self, request, *args, **kwargs):
        params_hash = hashlib.md5(str(request.query_params).encode()).hexdigest()
        cache_key = f'event_list_{params_hash}'
        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)
        
        response = super().get(request, *args, **kwargs)
        cache.set(cache_key, response.data, 60 * 15)
        return response
    
    def get_queryset(self):
        queryset = Event.objects.all()
        
        # Filter upcoming events
        upcoming_only = self.request.query_params.get('upcoming')
        if upcoming_only:
            queryset = queryset.filter(start_date__gt=timezone.now())
        
        return queryset.order_by('start_date')

class EventDetailAPIView(generics.RetrieveAPIView):
    """Event detail view"""
    serializer_class = EventDetailSerializer
    lookup_field = 'slug'
    queryset = Event.objects.all()

    def get(self, request, *args, **kwargs):
        cache_key = f'event_detail_{self.kwargs["slug"]}'
        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)
        
        response = super().get(request, *args, **kwargs)
        cache.set(cache_key, response.data, 60 * 30)
        return response
     
    def get_queryset(self):
        return Event.objects.all()

class BlogPostListAPIView(generics.ListAPIView):
    """Blog post listing"""
    serializer_class = BlogPostListSerializer
    pagination_class = StandardResultsSetPagination

    def get(self, request, *args, **kwargs):
        params_hash = hashlib.md5(str(request.query_params).encode()).hexdigest()
        cache_key = f'blog_list_{params_hash}'
        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)
        
        
        # Fetch from API
        category = request.query_params.get('category', 'technology')  # Default to tech
        if category not in ['technology', 'science']:
            category = 'technology'
        api_url = f'https://saurav.tech/NewsAPI/top-headlines/category/{category}/us.json'
        response = requests.get(api_url)
        articles = response.json().get('articles', [])

             
        # Map to data
        posts_data = [
            {
                'id': i,
                'title': art['title'],
                'slug': base64.urlsafe_b64encode(art['url'].encode()).decode(),
                'excerpt': art['description'],
                'featured_image': art['urlToImage'],
                'published_at': art['publishedAt'],
                'author': {'first_name': art['author'] or art['source']['name'], 'last_name': ''},
                'category': category,
                'views_count': 0  # No views from API
            } for i, art in enumerate(articles)
        ]

                # Search filter
        search = request.query_params.get('search')
        if search:
            posts_data = [p for p in posts_data if search.lower() in p['title'].lower() or search.lower() in p['excerpt'].lower()]
        
        # Pagination (manual since list)
        paginator = self.pagination_class()
        page = paginator.paginate_queryset(posts_data, request)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            cache.set(cache_key, paginated_response.data, 60 * 15)
            return paginated_response
        
        serializer = self.get_serializer(posts_data, many=True)
        data = serializer.data
        cache.set(cache_key, data, 60 * 15)
        return Response(data)
        
    
    def get_queryset(self):
        queryset = BlogPost.objects.filter(is_published=True).select_related('author')
        
        # Category filtering
        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category=category)
        
        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | Q(content__icontains=search)
            )
        
        return queryset.order_by('-is_featured', '-published_at')

class BlogPostDetailAPIView(generics.RetrieveAPIView):
    """Blog post detail view"""
    serializer_class = BlogPostDetailSerializer
    lookup_field = 'slug'
    
    def get(self, request, *args, **kwargs):
        slug = self.kwargs['slug']
        cache_key = f'blog_detail_{slug}'
        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)
        
        # Decode slug to URL
        try:
            article_url = base64.urlsafe_b64decode(slug.encode()).decode()
        except Exception:
            return Response({'error': 'Invalid slug'}, status=status.HTTP_404_NOT_FOUND)
        
        # Fetch and parse full content using newspaper3k
        try:
            article = Article(article_url)
            article.download()
            article.parse()
            article.nlp()  # Enable NLP for summary and keywords

            data = {
                'title': article.title,
                'content': article.text,
                'excerpt': article.summary or article.meta_description,
                'featured_image': article.top_image,
                'author': {
                    'first_name': article.authors[0] if article.authors else article.meta_data.get('author', 'External')
                },
                'category': request.query_params.get('category', 'technology'),  # Fallback from query or meta
                'tags': article.keywords,
                'published_at': article.publish_date or timezone.now(),
                'views_count': 1  
            }

                     
            serializer = self.get_serializer(data=data)
            if serializer.is_valid():
                response_data = serializer.data
                cache.set(cache_key, response_data, 60 * 30)  # 30 min cache
                return Response(response_data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        except ArticleException as e:
            return Response({'error': f'Failed to parse article: {str(e)}'}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({'error': 'Unexpected error fetching article'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    def get_queryset(self):
        return BlogPost.objects.filter(is_published=True).select_related('author')
    
    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        # Increment view count
        BlogPost.objects.filter(id=instance.id).update(views_count=models.F('views_count') + 1)
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

class ProductListAPIView(generics.ListAPIView):
    """Product listing"""
    serializer_class = ProductListSerializer
    pagination_class = StandardResultsSetPagination

    def get(self, request, *args, **kwargs):
        params_hash = hashlib.md5(str(request.query_params).encode()).hexdigest()
        cache_key = f'product_list_{params_hash}'
        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)
        
        response = super().get(request, *args, **kwargs)
        cache.set(cache_key, response.data, 60 * 15)
        return response
    
    def get_queryset(self):
        return Product.objects.filter(is_available=True).order_by('-is_featured', '-created_at')

class ProductDetailAPIView(generics.RetrieveAPIView):
    """Product detail view"""
    serializer_class = ProductDetailSerializer
    lookup_field = 'slug'
    queryset = Product.objects.filter(is_available=True)

    def get(self, request, *args, **kwargs):
        cache_key = f'product_detail_{self.kwargs["slug"]}'
        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)
        
        response = super().get(request, *args, **kwargs)
        cache.set(cache_key, response.data, 60 * 30)
        return response
    
    def get_queryset(self):
        return Product.objects.filter(is_available=True)

@api_view(['GET'])
def site_settings(request):
    """Site settings API"""
    cache_key = 'site_settings'
    cached_data = cache.get(cache_key)
    if cached_data:
        return Response(cached_data)
    
    try:
        settings = SiteSettings.objects.first()
        if settings:
            serializer = SiteSettingsSerializer(settings)
            data = serializer.data
            cache.set(cache_key, data, 60 * 60)  # 1 hour
            return Response(data)
        return Response({})
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
def search_api(request):
    """Global search API"""
    query = request.query_params.get('q', '')
    if not query:
        return Response({'results': []})
    
    search_type = request.query_params.get('type')  # Filter by type: courses,posts,teachers,events,faqs
    sort_by = request.query_params.get('sort_by', 'relevance')  # date or relevance (basic: -created_at for date)
    
    results = {}
    
    if not search_type or search_type == 'courses':
        courses = Course.objects.filter(
            Q(title__icontains=query) | Q(short_description__icontains=query),
            status='published'
        ).select_related('category', 'teacher__user')[:5]
        if sort_by == 'date':
            courses = courses.order_by('-created_at')
        results['courses'] = CourseListSerializer(courses, many=True).data
            
    if not search_type or search_type == 'posts':
        # For posts, fetch from API
        api_url = 'https://saurav.tech/NewsAPI/everything/bbc-news.json'  # Example source; adapt
        response = requests.get(api_url)
        articles = response.json().get('articles', [])
        filtered = [art for art in articles if query.lower() in art['title'].lower() or query.lower() in art['description'].lower()][:5]
        results['posts'] = [
            {
                'title': art['title'],
                'excerpt': art['description'],
                'slug': base64.urlsafe_b64encode(art['url'].encode()).decode(),
                'published_at': art['publishedAt']
            } for art in filtered
        ]
    
    if not search_type or search_type == 'teachers':
        teachers = Teacher.objects.filter(
            Q(user__first_name__icontains=query) | 
            Q(user__last_name__icontains=query) |
            Q(position__icontains=query)
        ).select_related('user')[:5]
        if sort_by == 'date':
            teachers = teachers.order_by('-user__created_at')
        results['teachers'] = TeacherListSerializer(teachers, many=True).data
    
    if not search_type or search_type == 'events':
        events = Event.objects.filter(
            Q(title__icontains=query) | Q(short_description__icontains=query)
        )[:5]
        if sort_by == 'date':
            events = events.order_by('-start_date')
        results['events'] = EventListSerializer(events, many=True).data
            
    if not search_type or search_type == 'faqs':
        faqs = FAQ.objects.filter(
            Q(question__icontains=query) | Q(answer__icontains=query),
            is_active=True
        )[:5]
        if sort_by == 'date':
            faqs = faqs.order_by('-created_at')
        results['faqs'] = FAQSerializer(faqs, many=True).data
    
    return Response({'results': results})
    
    
class CreatePaymentAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        # Flexible for any order_type; expect data in request.data
        order_type = request.data.get('order_type')
        item_id = request.data.get('item_id')
        quantity = request.data.get('quantity', 1)

        if order_type not in [choice[0] for choice in Order.ORDER_TYPE_CHOICES]:
            return Response({"error": "Invalid order type"}, status=status.HTTP_400_BAD_REQUEST)

        # Fetch item
        item = None
        if order_type == 'course':
            item = get_object_or_404(Course, id=item_id)
            if item.is_free:
                return Response({"error": "Course is free, no payment needed"}, status=status.HTTP_400_BAD_REQUEST)
        elif order_type == 'product':
            item = get_object_or_404(Product, id=item_id)
            if item.stock_quantity < quantity:
                return Response({"error": "Insufficient stock"}, status=status.HTTP_400_BAD_REQUEST)
        elif order_type == 'event':
            item = get_object_or_404(Event, id=item_id)
            # Assume Event has price field; add if not
            if hasattr(item, 'max_attendees') and item.current_attendees >= item.max_attendees:
                return Response({"error": "Event is full"}, status=status.HTTP_400_BAD_REQUEST)

        price = item.discount_price or item.price if hasattr(item, 'discount_price') else item.price
        amount = price * quantity

        # Create Order
        order_data = {
            'user': request.user,
            'order_type': order_type,
            'quantity': quantity,
            'amount': amount,
        }
        if order_type == 'course':
            order_data['course'] = item
        elif order_type == 'product':
            order_data['product'] = item
        elif order_type == 'event':
            order_data['event'] = item
        order = Order.objects.create(**order_data)

        reference = get_random_string(12).upper()

        # Create Payment
        payment = Payment.objects.create(
            user=request.user,
            order=order,
            amount=amount,
            reference=reference,
            method="paystack"
        )

        callback_url = request.build_absolute_uri(f'/api/payments/verify/{reference}/')  # Adjust URL

        init_response = paystack_initialize_payment(
            email=request.user.email,
            amount=amount * 100,  # Paystack in kobo
            reference=reference,
            callback_url=callback_url
        )

        if not init_response.get('status'):
            payment.status = 'failed'
            payment.save()
            return Response({"error": "Payment initialization failed"}, status=status.HTTP_400_BAD_REQUEST)

        return Response({
            "payment": PaymentSerializer(payment).data,
            "authorization_url": init_response.get("data", {}).get("authorization_url"),
            "access_code": init_response.get("data", {}).get("access_code"),
        })


class VerifyPaymentAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, reference):  # Changed to GET for callback, but POST ok too
        payment = get_object_or_404(Payment, reference=reference, user=request.user)
        
        if payment.status == 'success':
            return Response(PaymentSerializer(payment).data)  # Already processed

        status_value, tx_id, verified_amount = paystack_verify_transaction(reference)  # Assume returns amount too
        
        if verified_amount != payment.amount * 100:  # Validate amount
            payment.status = 'failed'
            payment.save()
            return Response({"error": "Amount mismatch"}, status=status.HTTP_400_BAD_REQUEST)

        payment.status = status_value
        payment.transaction_id = tx_id
        payment.save()

        return Response(PaymentSerializer(payment).data)


class ListOrdersAPIView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        queryset = Order.objects.filter(user=self.request.user)

        # Filtering
        status_param = self.request.query_params.get("status")
        if status_param:
            queryset = queryset.filter(status=status_param)

        # Search
        search = self.request.query_params.get("search")
        if search:
            queryset = queryset.filter(
                Q(payment__reference__icontains=search) |
                Q(course__title__icontains=search) |
                Q(product__title__icontains=search) |
                Q(event__title__icontains=search)
            ).distinct()

        # Ordering
        ordering = self.request.query_params.get("ordering", "-created_at")
        allowed_orderings = ["created_at", "-created_at", "amount", "-amount", "status", "-status"]
        if ordering in allowed_orderings:
            queryset = queryset.order_by(ordering)

        return queryset


class ListPaymentsAPIView(generics.ListAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        queryset = Payment.objects.filter(user=self.request.user)

        # Filtering
        status_param = self.request.query_params.get("status")
        method_param = self.request.query_params.get("method")
        if status_param:
            queryset = queryset.filter(status=status_param)
        if method_param:
            queryset = queryset.filter(method=method_param)

        # Search
        search = self.request.query_params.get("search")
        if search:
            queryset = queryset.filter(
                Q(reference__icontains=search) |
                Q(transaction_id__icontains=search) |
                Q(order__course__title__icontains=search) |
                Q(order__product__title__icontains=search) |
                Q(order__event__title__icontains=search)
            ).distinct()

        # Ordering
        ordering = self.request.query_params.get("ordering", "-created_at")
        allowed_orderings = ["created_at", "-created_at", "amount", "-amount", "status", "-status"]
        if ordering in allowed_orderings:
            queryset = queryset.order_by(ordering)

        return queryset



class RefundPaymentAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, payment_id):
        payment = get_object_or_404(Payment, id=payment_id, user=request.user)
        
        if payment.status != 'success':
            return Response({"error": "Only successful payments can be refunded"}, status=status.HTTP_400_BAD_REQUEST)
        
        if payment.status == 'refunded':
            return Response({"error": "Payment already refunded"}, status=status.HTTP_400_BAD_REQUEST)
        
        amount = request.data.get('amount')  # Optional for partial
        reason = request.data.get('reason', 'User requested refund')
        
        if amount:
            try:
                amount = Decimal(amount)
                if amount <= 0 or amount > payment.amount:
                    return Response({"error": "Invalid refund amount"}, status=status.HTTP_400_BAD_REQUEST)
            except:
                return Response({"error": "Invalid amount format"}, status=status.HTTP_400_BAD_REQUEST)
        
        # Initiate refund with Paystack
        refund_response = paystack_create_refund(payment.reference, amount=amount, reason=reason)
        
        if not refund_response.get('status'):
            return Response({"error": refund_response.get('message', 'Refund initiation failed')}, status=status.HTTP_400_BAD_REQUEST)
        
        # Update payment (full or partial)
        if amount:
            payment.refund_amount = (payment.refund_amount or Decimal(0)) + amount
        else:
            payment.refund_amount = payment.amount
            payment.status = 'refunded'  # Immediate for full; else wait for webhook
        
        payment.refund_reason = reason
        payment.refunded_at = timezone.now()
        payment.save()
        
        return Response(PaymentSerializer(payment).data)


class PaystackWebhookAPIView(APIView):
    authentication_classes = []
    permission_classes = []

    def post(self, request):
        payload = request.body
        signature = request.headers.get("x-paystack-signature")

        expected_signature = hmac.new(
            settings.PAYSTACK_SECRET_KEY.encode("utf-8"),
            msg=payload,
            digestmod=hashlib.sha512
        ).hexdigest()

        if signature != expected_signature:
            return HttpResponse(status=400)

        event = json.loads(payload.decode("utf-8"))
        event_type = event.get("event")

        data = event.get("data", {})
        reference = data.get("reference")

        if not reference:
            return HttpResponse(status=200)

        try:
            payment = Payment.objects.get(reference=reference)
        except Payment.DoesNotExist:
            return HttpResponse(status=200)

        if event_type == "charge.success":
            tx_id = data.get("id")
            payment.status = "success"
            payment.transaction_id = tx_id
            payment.metadata = data  
            payment.save()

        elif event_type in ["charge.failed", "payment.failed"]:
            payment.status = "failed"
            payment.save()

        elif event_type == "refund.processed":
            # Update on successful refund
            payment.status = "refunded" if data.get('status') == 'processed' else payment.status
            payment.refund_amount = Decimal(data.get('amount', 0)) / 100  # From kobo
            payment.refunded_at = timezone.now()
            payment.metadata.update(data)
            payment.save()

        elif event_type == "refund.failed":
            # Handle failed refund
            payment.metadata.update({'refund_error': data.get('message')})
            payment.save()

        return HttpResponse(status=200)


# Static pages (About, Privacy, Terms)
class AboutPageAPIView(generics.RetrieveAPIView):
    serializer_class = AboutPageSerializer
    def get_object(self):
        return AboutPage.objects.first()

class PrivacyPolicyAPIView(generics.RetrieveAPIView):
    serializer_class = PrivacyPolicySerializer
    def get_object(self):
        return PrivacyPolicy.objects.first()

class TermsPolicyAPIView(generics.RetrieveAPIView):
    serializer_class = TermsPolicySerializer
    def get_object(self):
        return TermsPolicy.objects.first()

# FAQ (list)
class FAQListAPIView(generics.ListAPIView):
    queryset = FAQ.objects.all()
    serializer_class = FAQSerializer

# Documentation (list & detail)
class DocumentationListAPIView(generics.ListAPIView):
    serializer_class = DocumentationSerializer
    queryset = Documentation.objects.filter(is_published=True)
    pagination_class = StandardResultsSetPagination  


class DocumentationDetailAPIView(generics.RetrieveAPIView):
    queryset = Documentation.objects.filter(is_published=True)
    serializer_class = DocumentationSerializer
    lookup_field = 'slug'

# Gallery images (list)
class GalleryImageListAPIView(generics.ListAPIView):
    serializer_class = GalleryImageSerializer
    queryset = GalleryImage.objects.all()
    pagination_class = StandardResultsSetPagination  


# Contact message submission (create)
class ContactMessageCreateAPIView(generics.CreateAPIView):
    serializer_class = ContactMessageSerializer

# Support ticket creation (create)
class SupportTicketCreateAPIView(generics.CreateAPIView):
    serializer_class = SupportTicketSerializer