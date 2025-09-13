import axios, { type AxiosResponse } from "axios";
import type {
  ApiResponse,
  HomepageData,
  CourseList,
  CourseDetail,
  Category,
  Teacher,
  EventList,
  EventDetail,
  BlogPostList,
  BlogPostDetail,
  ProductList,
  ProductDetail,
  SiteSettings,
  SearchResults,
  CourseFilters,
  BlogFilters,
  EventFilters,
} from "./types";

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for auth tokens
api.interceptors.request.use(
  (config) => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// API Functions

// Homepage
export const getHomepageData = async (): Promise<HomepageData> => {
  const response: AxiosResponse<HomepageData> = await api.get("/api/homepage/");
  return response.data;
};

// Courses
export const getCourses = async (
  filters: CourseFilters = {}
): Promise<ApiResponse<CourseList>> => {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  });

  const response: AxiosResponse<ApiResponse<CourseList>> = await api.get(
    `/api/courses/?${params.toString()}`
  );
  return response.data;
};

export const getCourseDetail = async (slug: string): Promise<CourseDetail> => {
  const response: AxiosResponse<CourseDetail> = await api.get(
    `/api/courses/${slug}/`
  );
  return response.data;
};

// Categories
export const getCategories = async (): Promise<Category[]> => {
  const response: AxiosResponse<Category[]> = await api.get("/api/categories/");
  return response.data;
};

// Teachers
export const getTeachers = async (page = 1): Promise<ApiResponse<Teacher>> => {
  const response: AxiosResponse<ApiResponse<Teacher>> = await api.get(
    `/api/teachers/?page=${page}`
  );
  return response.data;
};

export const getTeacherDetail = async (id: number): Promise<Teacher> => {
  const response: AxiosResponse<Teacher> = await api.get(
    `/api/teachers/${id}/`
  );
  return response.data;
};

// Events
export const getEvents = async (
  filters: EventFilters = {}
): Promise<ApiResponse<EventList>> => {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  });

  const response: AxiosResponse<ApiResponse<EventList>> = await api.get(
    `/api/events/?${params.toString()}`
  );
  return response.data;
};

export const getEventDetail = async (slug: string): Promise<EventDetail> => {
  const response: AxiosResponse<EventDetail> = await api.get(
    `/api/events/${slug}/`
  );
  return response.data;
};

// Blog
export const getBlogPosts = async (
  filters: BlogFilters = {}
): Promise<ApiResponse<BlogPostList>> => {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  });

  const response: AxiosResponse<ApiResponse<BlogPostList>> = await api.get(
    `/api/blog/?${params.toString()}`
  );
  return response.data;
};

export const getBlogPostDetail = async (
  slug: string
): Promise<BlogPostDetail> => {
  const response: AxiosResponse<BlogPostDetail> = await api.get(
    `/api/blog/${slug}/`
  );
  return response.data;
};

// Products
export const getProducts = async (
  page = 1
): Promise<ApiResponse<ProductList>> => {
  const response: AxiosResponse<ApiResponse<ProductList>> = await api.get(
    `/api/products/?page=${page}`
  );
  return response.data;
};

export const getProductDetail = async (
  slug: string
): Promise<ProductDetail> => {
  const response: AxiosResponse<ProductDetail> = await api.get(
    `/api/products/${slug}/`
  );
  return response.data;
};

// Site Settings
export const getSiteSettings = async (): Promise<SiteSettings> => {
  const response: AxiosResponse<SiteSettings> = await api.get("/api/settings/");
  return response.data;
};

// Search
export const searchGlobal = async (query: string): Promise<SearchResults> => {
  const response: AxiosResponse<{ results: SearchResults }> = await api.get(
    `/api/search/?q=${encodeURIComponent(query)}`
  );
  return response.data.results;
};

// Utility functions for error handling
export const handleApiError = (error: any): string => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.response?.data?.detail) {
    return error.response.data.detail;
  }
  if (error.message) {
    return error.message;
  }
  return "An unexpected error occurred";
};

// Cache utilities
export const getCachedData = <T>(key: string): T | null => {
  if (typeof window === "undefined") return null;

  try {
    const cached = localStorage.getItem(`cache_${key}`);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      // Cache for 5 minutes\
      if (Date.now() - timestamp < 5 * 60 * 1000) {
        return data;
      }
      localStorage.removeItem(`cache_${key}`);
    }
  } catch (error) {
    console.error("Cache error:", error);
  }

  return null;
};

export const setCachedData = <T>(key: string, data: T): void => {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(
      `cache_${key}`,
      JSON.stringify({
        data,
        timestamp: Date.now(),
      })
    );
  } catch (error) {
    console.error("Cache error:", error);
  }
};

export default api;
