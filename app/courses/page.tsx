"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Star, Users, Heart, Grid3X3, List, Search } from "lucide-react";

export default function CoursesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  // We can do /courses?page=2
  // This would help with SEO

  const courses = [
    {
      id: 1,
      title: "Learn basic JavaScript from start for beginner",
      price: "Free",
      rating: 5,
      reviews: 20,
      students: 31,
      instructor: "Mark Anthem",
      image: "/placeholder.svg?height=200&width=400&text=JavaScript+Course",
    },
    {
      id: 2,
      title: "Advanced React Development Course",
      price: "Free",
      rating: 5,
      reviews: 15,
      students: 25,
      instructor: "Sarah Johnson",
      image: "/placeholder.svg?height=200&width=400&text=React+Course",
    },
    {
      id: 3,
      title: "Python for Data Science",
      price: "Free",
      rating: 5,
      reviews: 30,
      students: 45,
      instructor: "David Chen",
      image: "/placeholder.svg?height=200&width=400&text=Python+Course",
    },
    {
      id: 4,
      title: "Web Design Fundamentals",
      price: "Free",
      rating: 5,
      reviews: 18,
      students: 35,
      instructor: "Lisa Wang",
      image: "/placeholder.svg?height=200&width=400&text=Web+Design+Course",
    },
    {
      id: 5,
      title: "Machine Learning Basics",
      price: "Free",
      rating: 5,
      reviews: 25,
      students: 40,
      instructor: "John Smith",
      image: "/placeholder.svg?height=200&width=400&text=ML+Course",
    },
    {
      id: 6,
      title: "Digital Marketing Strategy",
      price: "Free",
      rating: 5,
      reviews: 22,
      students: 38,
      instructor: "Emma Davis",
      image: "/placeholder.svg?height=200&width=400&text=Marketing+Course",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Our Courses</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span>Courses</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Top Controls */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
              <span className="text-sm text-gray-600">
                Showing 6 of 24 Results
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Input placeholder="Search courses..." className="w-64" />
              <Button size="sm">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Courses Grid */}
          {viewMode === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course) => (
                <Card
                  key={course.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative">
                    <Image
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-4 right-4 bg-green-500">
                      {course.price}
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                      <span className="text-sm text-gray-500 ml-2">
                        ({course.reviews} Reviews)
                      </span>
                    </div>
                    <Link href={`/courses/${course.id}`}>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 hover:text-orange-500 cursor-pointer">
                        {course.title}
                      </h3>
                    </Link>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                        <span className="text-sm font-medium">
                          {course.instructor}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{course.students}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          <span>10</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {courses.map((course) => (
                <Card
                  key={course.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="relative md:w-1/3">
                      <Image
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        width={400}
                        height={200}
                        className="w-full h-48 object-cover"
                      />
                      <Badge className="absolute top-4 right-4 bg-green-500">
                        {course.price}
                      </Badge>
                    </div>
                    <CardContent className="p-6 md:w-2/3">
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                        <span className="text-sm text-gray-500 ml-2">
                          ({course.reviews} Reviews)
                        </span>
                      </div>
                      <Link href={`/courses/${course.id}`}>
                        <h3 className="text-xl font-semibold text-gray-900 mb-4 hover:text-orange-500 cursor-pointer">
                          {course.title}
                        </h3>
                      </Link>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                          <span className="text-sm font-medium">
                            {course.instructor}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{course.students}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            <span>10</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="flex justify-center mt-12">
            {/* 
              We can do /courses?page=2
              This would help with SEO
            */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                Previous
              </Button>
              <Button size="sm">1</Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
