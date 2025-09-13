from rest_framework import serializers
from django.db.models import Avg, Count
from .models import (
    Course, Category, Teacher, User, Review, Event, 
    BlogPost, Product, Lecture, SiteSettings,
    AboutPage, ContactMessage, FAQ, PrivacyPolicy, TermsPolicy,
    Documentation, GalleryImage, SupportTicket, Order, Payment
)

class CategoryListSerializer(serializers.ModelSerializer):
    """Lightweight category serializer for listings"""
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'icon', 'color']

class CategoryDetailSerializer(serializers.ModelSerializer):
    """Detailed category serializer"""
    courses_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'icon', 'color', 'courses_count']
    
    def get_courses_count(self, obj):
        return obj.courses.filter(status='published').count()

class TeacherListSerializer(serializers.ModelSerializer):
    """Lightweight teacher serializer for listings"""
    full_name = serializers.CharField(source='user.get_full_name', read_only=True)
    avatar = serializers.ImageField(source='user.avatar', read_only=True)
    
    class Meta:
        model = Teacher
        fields = ['id', 'full_name', 'position', 'avatar', 'rating', 'total_students']

class TeacherDetailSerializer(serializers.ModelSerializer):
    """Detailed teacher serializer"""
    full_name = serializers.CharField(source='user.get_full_name', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)
    avatar = serializers.ImageField(source='user.avatar', read_only=True)
    bio = serializers.CharField(source='user.bio', read_only=True)
    courses_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Teacher
        fields = [
            'id', 'full_name', 'email', 'avatar', 'bio', 'title', 'position',
            'department', 'experience_years', 'specialization', 'education',
            'social_links', 'rating', 'total_students', 'total_courses', 'courses_count'
        ]
    
    def get_courses_count(self, obj):
        return obj.courses.filter(status='published').count()

class CourseListSerializer(serializers.ModelSerializer):
    """Lightweight course serializer for listings (homepage, course list)"""
    category_name = serializers.CharField(source='category.name', read_only=True)
    teacher_name = serializers.CharField(source='teacher.user.get_full_name', read_only=True)
    teacher_avatar = serializers.ImageField(source='teacher.user.avatar', read_only=True)
    
    class Meta:
        model = Course
        fields = [
            'id', 'title', 'slug', 'short_description', 'thumbnail',
            'category_name', 'teacher_name', 'teacher_avatar', 'display_price',
            'rating', 'total_reviews', 'enrolled_count', 'likes_count',
            'difficulty', 'duration_hours', 'is_free'
        ]

class LectureSerializer(serializers.ModelSerializer):
    """Lecture serializer"""
    class Meta:
        model = Lecture
        fields = ['id', 'title', 'description', 'duration', 'order', 'is_free']

class ReviewSerializer(serializers.ModelSerializer):
    """Review serializer"""
    user_name = serializers.CharField(source='user.get_full_name', read_only=True)
    user_avatar = serializers.ImageField(source='user.avatar', read_only=True)
    
    class Meta:
        model = Review
        fields = ['id', 'user_name', 'user_avatar', 'rating', 'comment', 'created_at']

class CourseDetailSerializer(serializers.ModelSerializer):
    """Detailed course serializer for single course view"""
    category = CategoryListSerializer(read_only=True)
    teacher = TeacherListSerializer(read_only=True)
    lectures = LectureSerializer(many=True, read_only=True)
    recent_reviews = serializers.SerializerMethodField()
    related_courses = serializers.SerializerMethodField()
    
    class Meta:
        model = Course
        fields = [
            'id', 'title', 'slug', 'description', 'short_description', 'thumbnail',
            'category', 'teacher', 'display_price', 'price', 'is_free', 'discount_price',
            'difficulty', 'duration_hours', 'total_lectures', 'enrolled_count',
            'rating', 'total_reviews', 'likes_count', 'lectures', 'recent_reviews',
            'related_courses', 'created_at', 'updated_at'
        ]
    
    def get_recent_reviews(self, obj):
        reviews = obj.reviews.select_related('user').order_by('-created_at')[:3]
        return ReviewSerializer(reviews, many=True).data
    
    def get_related_courses(self, obj):
        related = Course.objects.filter(
            category=obj.category, status='published'
        ).exclude(id=obj.id).select_related('category', 'teacher__user')[:3]
        return CourseListSerializer(related, many=True).data

class EventListSerializer(serializers.ModelSerializer):
    """Event list serializer"""
    class Meta:
        model = Event
        fields = [
            'id', 'title', 'slug', 'short_description', 'image',
            'location', 'start_date', 'end_date', 'is_online', 'is_upcoming'
        ]

class EventDetailSerializer(serializers.ModelSerializer):
    """Event detail serializer"""
    class Meta:
        model = Event
        fields = [
            'id', 'title', 'slug', 'description', 'short_description', 'image',
            'location', 'start_date', 'end_date', 'is_online', 'max_attendees',
            'current_attendees', 'is_upcoming', 'created_at'
        ]

class BlogPostListSerializer(serializers.ModelSerializer):
    """Blog post list serializer"""
    author_name = serializers.CharField(source='author.get_full_name', read_only=True)
    
    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'slug', 'excerpt', 'featured_image',
            'author_name', 'category', 'published_at', 'views_count'
        ]

class BlogPostDetailSerializer(serializers.ModelSerializer):
    """Blog post detail serializer"""
    author_name = serializers.CharField(source='author.get_full_name', read_only=True)
    author_avatar = serializers.ImageField(source='author.avatar', read_only=True)
    related_posts = serializers.SerializerMethodField()
    
    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'slug', 'content', 'excerpt', 'featured_image',
            'author_name', 'author_avatar', 'category', 'tags',
            'published_at', 'views_count', 'related_posts'
        ]
    
    def get_related_posts(self, obj):
        related = BlogPost.objects.filter(
            category=obj.category, is_published=True
        ).exclude(id=obj.id).select_related('author')[:3]
        return BlogPostListSerializer(related, many=True).data

class ProductListSerializer(serializers.ModelSerializer):
    """Product list serializer"""
    class Meta:
        model = Product
        fields = [
            'id', 'title', 'slug', 'short_description', 'image',
            'author', 'display_price', 'price', 'discount_price', 'is_available'
        ]

class ProductDetailSerializer(serializers.ModelSerializer):
    """Product detail serializer"""
    class Meta:
        model = Product
        fields = [
            'id', 'title', 'slug', 'description', 'short_description', 'image',
            'author', 'display_price', 'price', 'discount_price',
            'stock_quantity', 'is_available', 'created_at'
        ]

class SiteSettingsSerializer(serializers.ModelSerializer):
    """Site settings serializer"""
    class Meta:
        model = SiteSettings
        fields = [
            'site_name', 'site_description', 'contact_email', 'contact_phone',
            'address', 'social_links', 'hero_title', 'hero_subtitle', 'hero_image'
        ]

class AboutPageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutPage
        fields = ['id', 'title', 'content', 'updated_at']


class PrivacyPolicySerializer(serializers.ModelSerializer):
    class Meta:
        model = PrivacyPolicy
        fields = ['id', 'title', 'content', 'updated_at']


class TermsPolicySerializer(serializers.ModelSerializer):
    class Meta:
        model = TermsPolicy
        fields = ['id', 'title', 'content', 'updated_at']


class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = ['id', 'question', 'answer', 'order']


class DocumentationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Documentation
        fields = ['id', 'title', 'slug', 'content', 'is_published', 'created_at', 'updated_at']


class GalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryImage
        fields = ['id', 'title', 'image', 'description', 'uploaded_at']


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'subject', 'message', 'created_at']


class SupportTicketSerializer(serializers.ModelSerializer):
    class Meta:
        model = SupportTicket
        fields = ['id', 'user', 'subject', 'message', 'status', 'created_at', 'updated_at']
        read_only_fields = ['status', 'created_at', 'updated_at']



class OrderSerializer(serializers.ModelSerializer):
    item_title = serializers.SerializerMethodField()
    payment_status = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = [
            "id",
            "user",
            "order_type",
            "course",
            "product",
            "event",
            "quantity",
            "amount",
            "status",
            "created_at",
            "updated_at",
            "item_title",
            "payment_status",
        ]
        read_only_fields = ["id", "status", "created_at", "updated_at", "item_title", "payment_status"]

    def get_item_title(self, obj):
        if obj.order_type == 'course' and obj.course:
            return obj.course.title
        elif obj.order_type == 'product' and obj.product:
            return obj.product.title
        elif obj.order_type == 'event' and obj.event:
            return obj.event.title
        return None

    def get_payment_status(self, obj):
        return obj.payment.status if hasattr(obj, 'payment') else None

    def create(self, validated_data):
        return super().create(validated_data)


class PaymentSerializer(serializers.ModelSerializer):
    order = OrderSerializer(read_only=True)  

    class Meta:
        model = Payment
        fields = [
            "id",
            "user",
            "order",
            "amount",
            "method",
            "status",
            "reference",
            "transaction_id",
            "refund_amount",
            "refund_reason",
            "refunded_at",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]




