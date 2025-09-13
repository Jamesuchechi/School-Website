"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star, Clock, FileText, Users, User, Play, Heart } from "lucide-react";

export default function CourseDetailPage() {
  const [rating, setRating] = useState(0);

  const lectures = [
    { id: 1, title: "What is JavaScript", duration: "00:30:00", type: "video" },
    {
      id: 2,
      title: "Variables and Data Types",
      duration: "00:45:00",
      type: "video",
    },
    {
      id: 3,
      title: "Functions and Scope",
      duration: "00:35:00",
      type: "video",
    },
    { id: 4, title: "DOM Manipulation", duration: "00:50:00", type: "video" },
    { id: 5, title: "Event Handling", duration: "00:40:00", type: "video" },
    { id: 6, title: "Async JavaScript", duration: "00:55:00", type: "video" },
    { id: 7, title: "Final Project", duration: "01:20:00", type: "project" },
  ];

  const reviews = [
    {
      id: 1,
      name: "Bobby Aktar",
      date: "April 03, 2024",
      rating: 5,
      comment:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which.",
      avatar: "/placeholder.svg?height=50&width=50&text=BA",
    },
    {
      id: 2,
      name: "Humayun Ahmed",
      date: "April 13, 2024",
      rating: 5,
      comment:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which.",
      avatar: "/placeholder.svg?height=50&width=50&text=HA",
    },
    {
      id: 3,
      name: "Tania Aktar",
      date: "April 20, 2024",
      rating: 5,
      comment:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which.",
      avatar: "/placeholder.svg?height=50&width=50&text=TA",
    },
  ];

  const relatedCourses = [
    {
      id: 2,
      title: "Advanced React Development",
      price: "Free",
      students: 25,
      image: "/placeholder.svg?height=150&width=200&text=React+Course",
    },
    {
      id: 3,
      title: "Python for Data Science",
      price: "Free",
      students: 45,
      image: "/placeholder.svg?height=150&width=200&text=Python+Course",
    },
  ];

  const suggestedCourses = [
    {
      id: 4,
      title: "Introduction to Machine Learning",
      price: "$50",
      students: 31,
      image: "/placeholder.svg?height=80&width=120&text=ML+Course",
    },
    {
      id: 5,
      title: "How to build a basic game with Java",
      price: "$50",
      students: 28,
      image: "/placeholder.svg?height=80&width=120&text=Java+Course",
    },
    {
      id: 6,
      title: "Basic accounting from primary",
      price: "$50",
      students: 35,
      image: "/placeholder.svg?height=80&width=120&text=Accounting+Course",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Learn basic JavaScript</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/courses" className="hover:text-white">
                Courses
              </Link>
              <span className="mx-2">/</span>
              <span>Learn basic JavaScript</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Learn basic JavaScript from start for beginner
                  </h2>

                  {/* Course Meta */}
                  <div className="flex flex-wrap items-center gap-6 mb-6 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                      <div>
                        <p className="text-gray-500">Teacher</p>
                        <p className="font-semibold">Mark Anthem</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-500">Category</p>
                      <p className="font-semibold">Programming</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Review</p>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                        <span className="text-gray-500 ml-1">(20 Reviews)</span>
                      </div>
                    </div>
                  </div>

                  {/* Course Image */}
                  <Image
                    src="/placeholder.svg?height=400&width=800&text=JavaScript+Course+Video"
                    alt="Course"
                    width={800}
                    height={400}
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />

                  {/* Course Tabs */}
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                      <TabsTrigger value="instructor">Instructor</TabsTrigger>
                      <TabsTrigger value="reviews">Reviews</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="mt-6">
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-lg font-semibold mb-3">
                            Course Summary
                          </h3>
                          <p className="text-gray-600">
                            Lorem ipsum gravida nibh vel velit auctor aliquetn
                            sollicitudirem quibibendum auci elit cons equat
                            ipsutis sem nibh id elit. Duis sed odio sit amet
                            nibh vulputate cursus a sit amet mauris. Morbi
                            accumsan ipsum velit. Nam nec tellus.
                          </p>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold mb-3">
                            Requirements
                          </h3>
                          <p className="text-gray-600">
                            Lorem ipsum gravida nibh vel velit auctor aliquetn
                            sollicitudirem quibibendum auci elit cons equat
                            ipsutis sem nibh id elit. Duis sed odio sit amet
                            nibh vulputate cursus a sit amet mauris. Morbi
                            accumsan ipsum velit. Nam nec tellus.
                          </p>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="curriculum" className="mt-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-4">
                          Learn basic JavaScript Lecture Started
                        </h3>
                        <Accordion type="single" collapsible className="w-full">
                          {lectures.map((lecture, index) => (
                            <AccordionItem
                              key={lecture.id}
                              value={`item-${lecture.id}`}
                            >
                              <AccordionTrigger className="hover:no-underline">
                                <div className="flex items-center gap-4 text-left">
                                  <FileText className="w-5 h-5 text-gray-400" />
                                  <span className="text-sm text-gray-500">
                                    Lecture {index + 1}.{lecture.id}
                                  </span>
                                  <span className="font-medium">
                                    {lecture.title}
                                  </span>
                                  <div className="flex items-center gap-1 text-sm text-gray-500 ml-auto">
                                    <Clock className="w-4 h-4" />
                                    <span>{lecture.duration}</span>
                                  </div>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent>
                                <p className="text-gray-600 pl-9">
                                  Ut quis scelerisque risus, et viverra nisi.
                                  Phasellus ultricies luctus augue, eget maximus
                                  felis laoreet quis. Maecenas bibendum tempor
                                  eros.
                                </p>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </div>
                    </TabsContent>

                    <TabsContent value="instructor" className="mt-6">
                      <div className="flex items-start gap-6">
                        <Image
                          src="/placeholder.svg?height=120&width=120&text=Instructor"
                          alt="Instructor"
                          width={120}
                          height={120}
                          className="w-24 h-24 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="text-xl font-semibold mb-2">
                            Sumon Hasan
                          </h3>
                          <p className="text-gray-600 mb-4">
                            Senior WordPress Developer
                          </p>
                          <div className="flex gap-2 mb-4">
                            <Button variant="outline" size="sm">
                              Facebook
                            </Button>
                            <Button variant="outline" size="sm">
                              Twitter
                            </Button>
                            <Button variant="outline" size="sm">
                              LinkedIn
                            </Button>
                          </div>
                          <p className="text-gray-600">
                            Lorem ipsum dolor sit amet, consectetur adipisicing
                            elit. Delectus fuga ratione molestiae unde provident
                            quibusdam sunt, doloremque. Error omnis mollitia, ex
                            dolor sequi. Et, quibusdam excepturi. Animi
                            assumenda, consequuntur dolorum odio sit inventore
                            aliquid, optio fugiat alias.
                          </p>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="reviews" className="mt-6">
                      <div className="space-y-6">
                        <h3 className="text-lg font-semibold">
                          Student Reviews
                        </h3>

                        {/* Reviews List */}
                        <div className="space-y-6">
                          {reviews.map((review) => (
                            <div key={review.id} className="flex gap-4">
                              <Image
                                src={review.avatar || "/placeholder.svg"}
                                alt={review.name}
                                width={50}
                                height={50}
                                className="w-12 h-12 rounded-full object-cover"
                              />
                              <div className="flex-1">
                                <div className="flex items-center gap-4 mb-2">
                                  <h4 className="font-semibold">
                                    {review.name}
                                  </h4>
                                  <span className="text-sm text-gray-500">
                                    {review.date}
                                  </span>
                                </div>
                                <p className="text-gray-600 mb-3">
                                  {review.comment}
                                </p>
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                                    />
                                  ))}
                                  <span className="text-sm text-gray-500 ml-1">
                                    / 5 Star
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        {/* Review Form */}
                        <div className="border-t pt-6">
                          <h4 className="text-lg font-semibold mb-4">
                            Leave A Comment
                          </h4>
                          <form className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                              <Input placeholder="First name" />
                              <Input placeholder="Last Name" />
                            </div>
                            <div>
                              <p className="text-sm font-medium mb-2">
                                Your Rating:
                              </p>
                              <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <button
                                    key={i}
                                    type="button"
                                    onClick={() => setRating(i + 1)}
                                    className="p-1"
                                  >
                                    <Star
                                      className={`w-5 h-5 ${
                                        i < rating
                                          ? "fill-yellow-400 text-yellow-400"
                                          : "text-gray-300"
                                      }`}
                                    />
                                  </button>
                                ))}
                              </div>
                            </div>
                            <Textarea placeholder="Comment" rows={4} />
                            <Button className="bg-orange-500 hover:bg-orange-600">
                              Post Comment
                            </Button>
                          </form>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* Related Courses */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Related Courses
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {relatedCourses.map((course) => (
                    <Card
                      key={course.id}
                      className="overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <div className="relative">
                        <Image
                          src={course.image || "/placeholder.svg"}
                          alt={course.title}
                          width={200}
                          height={150}
                          className="w-full h-40 object-cover"
                        />
                        <Badge className="absolute top-4 right-4 bg-green-500">
                          {course.price}
                        </Badge>
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-yellow-400 text-yellow-400"
                            />
                          ))}
                          <span className="text-sm text-gray-500 ml-2">
                            (20 Reviews)
                          </span>
                        </div>
                        <Link href={`/courses/${course.id}`}>
                          <h4 className="font-semibold text-gray-900 mb-2 hover:text-orange-500 cursor-pointer">
                            {course.title}
                          </h4>
                        </Link>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                            <span className="text-sm font-medium">
                              Mark Anthem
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
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Course Features */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">
                    Course Features
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-orange-500" />
                        <span>Duration:</span>
                      </div>
                      <span className="font-medium">10 Hours</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-orange-500" />
                        <span>Lectures:</span>
                      </div>
                      <span className="font-medium">
                        {lectures.length.toString().padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Play className="w-4 h-4 text-orange-500" />
                        <span>Quizzes:</span>
                      </div>
                      <span className="font-medium">5</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-orange-500" />
                        <span>Students:</span>
                      </div>
                      <span className="font-medium">100</span>
                    </div>
                  </div>
                  <div className="border-t pt-4 mt-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg">Price:</span>
                      <span className="text-2xl font-bold text-orange-500">
                        $25
                      </span>
                    </div>
                    <Button className="w-full bg-orange-500 hover:bg-orange-600">
                      Enroll Now
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* You May Like */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">You may like</h3>
                  <div className="space-y-4">
                    {suggestedCourses.map((course) => (
                      <div key={course.id} className="flex gap-3">
                        <Image
                          src={course.image || "/placeholder.svg"}
                          alt={course.title}
                          width={80}
                          height={60}
                          className="w-16 h-12 object-cover rounded"
                        />
                        <div className="flex-1">
                          <Link href={`/courses/${course.id}`}>
                            <h4 className="text-sm font-medium text-gray-900 hover:text-orange-500 cursor-pointer mb-1">
                              {course.title}
                            </h4>
                          </Link>
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-1 text-gray-500">
                              <User className="w-3 h-3" />
                              <span>{course.students}</span>
                            </div>
                            <span className="font-medium text-orange-500">
                              {course.price}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
