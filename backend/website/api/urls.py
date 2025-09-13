from django.urls import path
# from rest_framework.routers import DefaultRouter
from . import views

urlpatterns = [
    # Homepage
    path('homepage/', views.HomePageAPIView.as_view(), name='homepage'),

    # Courses
    path('courses/', views.CourseListAPIView.as_view(), name='course-list'),
    path('courses/<slug:slug>/',
         views.CourseDetailAPIView.as_view(), name='course-detail'),

    # Categories
    path('categories/', views.CategoryListAPIView.as_view(), name='category-list'),

    # Teachers
    path('teachers/', views.TeacherListAPIView.as_view(), name='teacher-list'),
    path('teachers/<int:id>/', views.TeacherDetailAPIView.as_view(),
         name='teacher-detail'),

    # Events
    path('events/', views.EventListAPIView.as_view(), name='event-list'),
    path('events/<slug:slug>/',
         views.EventDetailAPIView.as_view(), name='event-detail'),

    # Blog
    path('blog/', views.BlogPostListAPIView.as_view(), name='blog-list'),
    path('blog/<slug:slug>/',
         views.BlogPostDetailAPIView.as_view(), name='blog-detail'),

    # Shop
    path('products/', views.ProductListAPIView.as_view(), name='product-list'),
    path('products/<slug:slug>/',
         views.ProductDetailAPIView.as_view(), name='product-detail'),

    # Site settings
    path('settings/', views.site_settings, name='site-settings'),

    # Search
    path('search/', views.search_api, name='search'),


    # payments
    path("orders/create/", views.CreatePaymentAPIView.as_view(), name="create-order"),
    path("orders/", views.ListOrdersAPIView.as_view(), name="list-orders"),
    path("payments/", views.ListPaymentsAPIView.as_view(), name="list-payments"),
    path("payments/verify/<str:reference>/", views.VerifyPaymentAPIView.as_view(), name="verify-payment"),
    path("payments/<int:payment_id>/refund/", views.RefundPaymentAPIView.as_view(), name="refund-payment"),
    path("payments/webhook/", views.PaystackWebhookAPIView.as_view(), name="paystack-webhook"),

    # Static pages
     path('about/', views.AboutPageAPIView.as_view(), name='about'),
     path('privacy-policy/', views.PrivacyPolicyAPIView.as_view(), name='privacy-policy'),
     path('terms-policy/', views.TermsPolicyAPIView.as_view(), name='terms-policy'),

     # FAQ
     path('faqs/', views.FAQListAPIView.as_view(), name='faq-list'),

     # Documentation
     path('docs/', views.DocumentationListAPIView.as_view(), name='documentation-list'),
     path('docs/<slug:slug>/', views.DocumentationDetailAPIView.as_view(), name='documentation-detail'),

     # Gallery
     path('gallery/', views.GalleryImageListAPIView.as_view(), name='gallery-list'),

     # Contact & Support
     path('contact/', views.ContactMessageCreateAPIView.as_view(), name='contact-message'),
     path('support/', views.SupportTicketCreateAPIView.as_view(), name='support-ticket'),


]
