"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Users,
  Heart,
  Calendar,
  Clock,
  MapPin,
  Play,
} from "lucide-react";
import { ScrollAnimation } from "@/components/scroll-animation";
import { CategoryCarousel } from "@/components/category-carousel";
import { useState } from "react";
import {
  featuredCourses,
  upcomingEvents,
  facilities,
  testimonial,
  instructors,
} from "@/lib/samples";

export default function HomePage() {
  // const [featuredCourses, setFeaturedCourses] = useState(ft);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-32 pb-40 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=800&width=1200&text=Students+Learning"
            alt="Students Learning"
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <ScrollAnimation>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Choose the right theme for education
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Donec vitae sapien ut libero venenatis faucibus. Nullam quis
                ante. Etiam sit amet orci eget eros faucibus tincidunt Sed
                fringilla mauris amet nibh.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
                  Read More
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-white hover:text-blue-900 bg-transparent"
                >
                  Get Started
                </Button>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Categories Carousel - Overlapping Hero */}
      <ScrollAnimation>
        <CategoryCarousel />
      </ScrollAnimation>

      {/* About & Events Section */}
      <section className="py-20 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <ScrollAnimation>
              <div className="mb-8">
                <Badge className="mb-4">About us</Badge>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Welcome to Edubin
                </h2>
                <p className="text-gray-600 mb-6">
                  Lorem ipsum gravida nibh vel velit auctor aliquetn
                  sollicitudirem quibibendum auci elit cons equat ipsutis sem
                  nibh id elit. Duis sed odio sit amet nibh vulputate cursus a
                  sit amet mauris. Morbi accumsan ipsum velit.
                </p>
                <p className="text-gray-600 mb-8">
                  Nam nec tellus a odio tincidunt mauris. auci elit cons equat
                  ipsutis sem nibh id elit. Duis sed odio sit amet nibh
                  vulputate cursus a sit amet mauris.
                </p>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  Learn More
                </Button>
              </div>
            </ScrollAnimation>

            <ScrollAnimation delay={200}>
              <div className="relative">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 rounded-lg overflow-hidden">
                  <Image
                    src="/placeholder.svg?height=400&width=600&text=Events+Background"
                    alt="Events Background"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-white/85"></div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Upcoming events
                  </h3>
                  <Card className="p-6 bg-white/90 backdrop-blur-sm shadow-lg border-0">
                    <div className="space-y-6">
                      {upcomingEvents.map((event, index) => (
                        <div
                          key={index}
                          className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0"
                        >
                          <div className="flex items-start gap-2 text-sm text-orange-500 mb-2">
                            <Calendar className="w-4 h-4 mt-0.5" />
                            <span>{event.date}</span>
                          </div>
                          <Link href="/events/1">
                            <h4 className="text-lg font-semibold text-gray-900 mb-2 hover:text-orange-500 cursor-pointer transition-colors">
                              {event.title}
                            </h4>
                          </Link>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4 text-orange-500" />
                              <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4 text-orange-500" />
                              <span>{event.location}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <ScrollAnimation>
            <div className="grid md:grid-cols-2 gap-0 rounded-lg overflow-hidden">
              <div className="bg-blue-600 text-white p-12 hover:bg-blue-700 transition-colors duration-300">
                <h3 className="text-2xl font-bold mb-4">Apply for fall 2024</h3>
                <p className="mb-6 text-blue-100">
                  Gravida nibh vel velit auctor aliquetn sollicitudirem sem
                  quibibendum auci elit cons equat ipsutis sem nibh id elituis
                  sed odio sit amet nibh vulputate cursus equat ipsutis.
                </p>
                <Button className="bg-white text-blue-600 hover:bg-gray-100">
                  Apply Now
                </Button>
              </div>
              <div className="bg-orange-500 text-white p-12 hover:bg-orange-600 transition-colors duration-300">
                <h3 className="text-2xl font-bold mb-4">
                  Apply for scholarship
                </h3>
                <p className="mb-6 text-orange-100">
                  Gravida nibh vel velit auctor aliquetn sollicitudirem sem
                  quibibendum auci elit cons equat ipsutis sem nibh id elituis
                  sed odio sit amet nibh vulputate cursus equat ipsutis.
                </p>
                <Button className="bg-white text-orange-500 hover:bg-gray-100">
                  Apply Now
                </Button>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <ScrollAnimation>
            <div className="text-center mb-12">
              <Badge className="mb-4">Our courses</Badge>
              <h2 className="text-4xl font-bold text-gray-900">
                Featured courses
              </h2>
            </div>
          </ScrollAnimation>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course, index) => (
              <ScrollAnimation key={index} delay={index * 100}>
                <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                  <div className="relative group">
                    <Image
                      src={`/placeholder.svg?height=200&width=400&text=Course+${
                        index + 1
                      }`}
                      alt={course.title}
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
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
                    <Link href="/courses/1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 hover:text-orange-500 cursor-pointer transition-colors">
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
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Video Feature Section */}
      <section className="py-20 bg-blue-900 text-white relative">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=600&width=1200&text=Facilities+Background"
            alt="Facilities Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-blue-900/85"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimation>
              <div className="text-center lg:text-left">
                <Button
                  size="lg"
                  className="w-20 h-20 rounded-full bg-orange-500 hover:bg-orange-600 mb-8 hover:scale-110 transition-transform duration-300"
                >
                  <Play className="w-8 h-8" />
                </Button>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <div>
                <h3 className="text-3xl font-bold mb-8">Our Facilities</h3>
                <div className="space-y-6">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <div className="w-6 h-6 bg-white rounded"></div>
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold mb-2">
                          {facility.title}
                        </h4>
                        <p className="text-blue-100">{facility.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <ScrollAnimation>
              <div>
                <Badge className="mb-4">Featured Teachers</Badge>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Meet Our teachers
                </h2>
                <p className="text-gray-600 mb-6">
                  Lorem ipsum gravida nibh vel velit auctor aliquetn
                  sollicitudirem quibibendum auci elit cons equat ipsutis sem
                  nibh id elit. Duis sed odio sit amet nibh vulputate cursus a
                  sit amet mauris.
                </p>
                <p className="text-gray-600 mb-8">
                  Morbi accumsan ipsum velit. Nam nec tellus a odio tincidunt
                  mauris. auci elit cons equat ipsutis sem nibh id elit.
                </p>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  Career with us
                </Button>
              </div>
            </ScrollAnimation>
            <div className="grid grid-cols-2 gap-6">
              {instructors.map((teacher, index) => (
                <ScrollAnimation key={index} delay={index * 100}>
                  <Card className="text-center hover:shadow-lg transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4 overflow-hidden">
                        <Image
                          src={`/placeholder.svg?height=80&width=80&text=Teacher+${
                            index + 1
                          }`}
                          alt={teacher.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <Link href="/teachers/1">
                        <h3 className="font-semibold text-gray-900 hover:text-orange-500 cursor-pointer transition-colors">
                          {teacher.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-500">{teacher.role}</p>
                    </CardContent>
                  </Card>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Publications/Shop Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <ScrollAnimation>
            <div className="flex justify-between items-end mb-12">
              <div>
                <Badge className="mb-4">Publications</Badge>
                <h2 className="text-4xl font-bold text-gray-900">From Store</h2>
              </div>
              <Button variant="outline">All Products</Button>
            </div>
          </ScrollAnimation>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Set for life",
                author: "By Scott Trench",
                price: "$50",
              },
              { title: "A Daughters", author: "By Scott Trench", price: "$30" },
              { title: "A Magnet", author: "By Scott Trench", price: "$20" },
              {
                title: "Pieces of light",
                author: "By Scott Trench",
                price: "$75",
              },
            ].map((book, index) => (
              <ScrollAnimation key={index} delay={index * 100}>
                <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group hover:-translate-y-2">
                  <div className="relative group">
                    <Image
                      src={`/placeholder.svg?height=300&width=250&text=Book+${
                        index + 1
                      }`}
                      alt={book.title}
                      width={250}
                      height={300}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Button
                        size="sm"
                        className="bg-white text-gray-900 hover:bg-gray-100"
                      >
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <Link href="/shop/1">
                      <h3 className="font-semibold text-gray-900 hover:text-orange-500 cursor-pointer transition-colors">
                        {book.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-500 mb-2">{book.author}</p>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-orange-500">
                        {book.price}
                      </span>
                      <Button
                        size="sm"
                        className="bg-orange-500 hover:bg-orange-600"
                      >
                        Buy Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-blue-900 text-white relative">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=600&width=1200&text=Testimonials+Background"
            alt="Testimonials Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-blue-900/80"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <ScrollAnimation>
            <div className="text-center mb-12">
              <Badge className="mb-4">Testimonial</Badge>
              <h2 className="text-4xl font-bold">What they say</h2>
            </div>
          </ScrollAnimation>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonial.map((testimonial, index) => (
              <ScrollAnimation key={index} delay={index * 100}>
                <Card className="bg-white/15 backdrop-blur-sm border-white/20 text-white hover:bg-white/25 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 bg-gray-300 rounded-full flex-shrink-0"></div>
                      <div className="text-4xl text-orange-500">"</div>
                    </div>
                    <p className="mb-4 text-blue-100">{testimonial.quote}</p>
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-blue-200">
                        {testimonial.role}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <ScrollAnimation>
            <div className="text-center mb-12">
              <Badge className="mb-4">Latest News</Badge>
              <h2 className="text-4xl font-bold text-gray-900">
                From the news
              </h2>
            </div>
          </ScrollAnimation>
          <div className="grid lg:grid-cols-2 gap-12">
            <ScrollAnimation>
              <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=250&width=500&text=Featured+News"
                    alt="Featured news"
                    width={500}
                    height={250}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>2 December 2024</span>
                    </div>
                    <span>By Adam Linn</span>
                  </div>
                  <Link href="/blog/1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4 hover:text-orange-500 cursor-pointer transition-colors">
                      Tips to grade high CGPA in university life
                    </h3>
                  </Link>
                  <p className="text-gray-600">
                    Lorem ipsum gravida nibh vel velit auctor aliquetn
                    sollicitudirem quibibendum auci elit cons equat ipsutis sem
                    nibh id elit. Duis sed odio sit amet nibh vulputate cursus a
                    sit amet mauris.
                  </p>
                </CardContent>
              </Card>
            </ScrollAnimation>
            <div className="space-y-6">
              {[
                {
                  title: "Intellectual communication",
                  date: "2 December 2024",
                  author: "Adam Linn",
                },
                {
                  title: "Study makes you perfect",
                  date: "5 December 2024",
                  author: "Sarah Johnson",
                },
                {
                  title: "Technology education is now...",
                  date: "8 December 2024",
                  author: "David Chen",
                },
              ].map((news, index) => (
                <ScrollAnimation key={index} delay={index * 100}>
                  <Card className="hover:shadow-lg transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <Image
                          src={`/placeholder.svg?height=80&width=120&text=News+${
                            index + 1
                          }`}
                          alt={news.title}
                          width={120}
                          height={80}
                          className="w-24 h-16 object-cover rounded flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                        />
                        <div>
                          <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{news.date}</span>
                            </div>
                            <span>By {news.author}</span>
                          </div>
                          <Link href="/blog/1">
                            <h3 className="font-semibold text-gray-900 hover:text-orange-500 cursor-pointer transition-colors">
                              {news.title}
                            </h3>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {[...Array(6)].map((_, index) => (
              <ScrollAnimation key={index} delay={index * 50}>
                <div className="text-center">
                  <div className="w-24 h-12 bg-gray-300 rounded mx-auto hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
