// API Response Types
export interface ApiResponse<T> {
  results?: T[]
  count?: number
  next?: string | null
  previous?: string | null
  data?: T
}

// Base Types
export interface BaseModel {
  id: number
  created_at?: string
  updated_at?: string
}

// Category Types
export interface Category extends BaseModel {
  name: string
  slug: string
  description?: string
  icon?: string
  color: string
  courses_count?: number
}

// Teacher Types
export interface Teacher extends BaseModel {
  full_name: string
  email?: string
  avatar?: string
  bio?: string
  title?: string
  position: string
  department?: string
  experience_years?: number
  specialization?: string
  education?: string
  social_links?: Record<string, string>
  rating: number
  total_students: number
  total_courses: number
  courses_count?: number
}

// Course Types
export interface CourseList extends BaseModel {
  title: string
  slug: string
  short_description?: string
  thumbnail: string
  category_name: string
  teacher_name: string
  teacher_avatar?: string
  display_price: string
  rating: number
  total_reviews: number
  enrolled_count: number
  likes_count: number
  difficulty: "beginner" | "intermediate" | "advanced"
  duration_hours: number
  is_free: boolean
}

export interface Lecture extends BaseModel {
  title: string
  description?: string
  duration: string
  order: number
  is_free: boolean
}

export interface Review extends BaseModel {
  user_name: string
  user_avatar?: string
  rating: number
  comment: string
  created_at: string
}

export interface CourseDetail extends CourseList {
  description: string
  category: Category
  teacher: Teacher
  price: number
  discount_price?: number
  total_lectures: number
  lectures: Lecture[]
  recent_reviews: Review[]
  related_courses: CourseList[]
}

// Event Types
export interface EventList extends BaseModel {
  title: string
  slug: string
  short_description?: string
  image: string
  location: string
  start_date: string
  end_date: string
  is_online: boolean
  is_upcoming: boolean
}

export interface EventDetail extends EventList {
  description: string
  max_attendees?: number
  current_attendees: number
}

// Blog Types
export interface BlogPostList extends BaseModel {
  title: string
  slug: string
  excerpt?: string
  featured_image: string
  author_name: string
  category?: string
  published_at: string
  views_count: number
}

export interface BlogPostDetail extends BlogPostList {
  content: string
  author_avatar?: string
  tags: string[]
  related_posts: BlogPostList[]
}

// Product Types
export interface ProductList extends BaseModel {
  title: string
  slug: string
  short_description?: string
  image: string
  author?: string
  display_price: string
  price: number
  discount_price?: number
  is_available: boolean
}

export interface ProductDetail extends ProductList {
  description: string
  stock_quantity: number
}

// Site Settings
export interface SiteSettings {
  site_name: string
  site_description?: string
  contact_email: string
  contact_phone: string
  address: string
  social_links?: Record<string, string>
  hero_title?: string
  hero_subtitle?: string
  hero_image?: string
}

// Homepage Data
export interface HomepageData {
  featured_courses: CourseList[]
  categories: Category[]
  upcoming_events: EventList[]
  featured_teachers: Teacher[]
  featured_products: ProductList[]
  latest_posts: BlogPostList[]
}

// Search Results
export interface SearchResults {
  courses: CourseList[]
  posts: BlogPostList[]
  teachers: Teacher[]
}

// API Query Parameters
export interface CourseFilters {
  category?: string
  difficulty?: string
  is_free?: boolean
  search?: string
  ordering?: string
  page?: number
  page_size?: number
}

export interface BlogFilters {
  category?: string
  search?: string
  page?: number
  page_size?: number
}

export interface EventFilters {
  upcoming?: boolean
  page?: number
  page_size?: number
}
