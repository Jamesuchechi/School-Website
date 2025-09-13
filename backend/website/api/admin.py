from django.contrib import admin
from .models import (
    User, Category, Teacher, Course, Lecture, Review, Event,
    BlogPost, Product, Enrollment, SiteSettings,
    AboutPage, ContactMessage, FAQ, PrivacyPolicy, TermsPolicy,
    Documentation, GalleryImage, SupportTicket
)

# Custom admin configurations


class UserAdmin(admin.ModelAdmin):
    list_display = ('username', 'email', 'phone', 'is_teacher',
                    'is_student', 'date_of_birth', 'created_at')
    list_filter = ('is_teacher', 'is_student', 'created_at')
    search_fields = ('username', 'email', 'phone', 'bio')


class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'icon', 'color', 'is_active', 'created_at')
    list_filter = ('is_active',)
    search_fields = ('name', 'description')


class TeacherAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'position', 'department', 'experience_years',
                    'is_featured', 'rating', 'total_students', 'total_courses')
    list_filter = ('is_featured', 'department')
    search_fields = ('user__username', 'user__first_name',
                     'user__last_name', 'position', 'department', 'specialization')


class CourseAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'teacher', 'difficulty', 'price',
                    'is_free', 'status', 'is_featured', 'created_at', 'published_at')
    list_filter = ('category', 'teacher', 'difficulty',
                   'status', 'is_featured', 'is_free')
    search_fields = ('title', 'description', 'short_description')
    date_hierarchy = 'created_at'


class LectureAdmin(admin.ModelAdmin):
    list_display = ('title', 'course', 'order',
                    'duration', 'is_free', 'created_at')
    list_filter = ('course', 'is_free')
    search_fields = ('title', 'description')


class ReviewAdmin(admin.ModelAdmin):
    list_display = ('course', 'user', 'rating', 'comment', 'created_at')
    list_filter = ('rating', 'created_at')
    search_fields = ('course__title', 'user__username', 'comment')


class EventAdmin(admin.ModelAdmin):
    list_display = ('title', 'location', 'start_date', 'end_date',
                    'is_online', 'is_featured', 'max_attendees', 'current_attendees')
    list_filter = ('is_online', 'is_featured', 'start_date')
    search_fields = ('title', 'description', 'location')
    date_hierarchy = 'start_date'


class BlogPostAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'category', 'is_featured',
                    'is_published', 'views_count', 'created_at', 'published_at')
    list_filter = ('is_featured', 'is_published', 'category')
    search_fields = ('title', 'content', 'excerpt', 'tags')
    date_hierarchy = 'created_at'


class ProductAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'price', 'discount_price',
                    'stock_quantity', 'is_featured', 'is_available', 'created_at')
    list_filter = ('is_featured', 'is_available')
    search_fields = ('title', 'author', 'description', 'short_description')


class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ('user', 'course', 'enrolled_at',
                    'progress', 'completed_at')
    list_filter = ('progress',)
    search_fields = ('user__username', 'course__title')
    date_hierarchy = 'enrolled_at'


class SiteSettingsAdmin(admin.ModelAdmin):
    list_display = ('site_name', 'contact_email', 'contact_phone')
    search_fields = ('site_name', 'site_description',
                     'contact_email', 'contact_phone')
    
class AboutPageAdmin(admin.ModelAdmin):
    list_display = ('title', 'updated_at')
    search_fields = ('title', 'content')

class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'created_at', 'is_resolved')
    list_filter = ('is_resolved', 'created_at')
    search_fields = ('name', 'email', 'subject', 'message')

class FAQAdmin(admin.ModelAdmin):
    list_display = ('question', 'order')
    ordering = ('order',)
    search_fields = ('question', 'answer')

class PrivacyPolicyAdmin(admin.ModelAdmin):
    list_display = ('title', 'updated_at')

class TermsPolicyAdmin(admin.ModelAdmin):
    list_display = ('title', 'updated_at')

class DocumentationAdmin(admin.ModelAdmin):
    list_display = ('title', 'is_published', 'created_at', 'updated_at')
    search_fields = ('title', 'content')
    prepopulated_fields = {"slug": ("title",)}

class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ('title', 'uploaded_at')
    search_fields = ('title', 'description')

class SupportTicketAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'subject', 'status', 'created_at', 'updated_at')
    list_filter = ('status', 'created_at')
    search_fields = ('subject', 'message', 'user__username')


admin.site.register(User, UserAdmin)
admin.site.register(Category, CategoryAdmin)
admin.site.register(Teacher, TeacherAdmin)
admin.site.register(Course, CourseAdmin)
admin.site.register(Lecture, LectureAdmin)
admin.site.register(Review, ReviewAdmin)
admin.site.register(Event, EventAdmin)
admin.site.register(BlogPost, BlogPostAdmin)
admin.site.register(Product, ProductAdmin)
admin.site.register(Enrollment, EnrollmentAdmin)
admin.site.register(SiteSettings, SiteSettingsAdmin)
admin.site.register(AboutPage, AboutPageAdmin)
admin.site.register(ContactMessage, ContactMessageAdmin)
admin.site.register(FAQ, FAQAdmin)
admin.site.register(PrivacyPolicy, PrivacyPolicyAdmin)
admin.site.register(TermsPolicy, TermsPolicyAdmin)
admin.site.register(Documentation, DocumentationAdmin)
admin.site.register(GalleryImage, GalleryImageAdmin)
admin.site.register(SupportTicket, SupportTicketAdmin)
