"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, User, Search, Clock } from "lucide-react"

const newsData = [
  {
    id: 1,
    title: "Edubin Launches New AI-Powered Learning Platform",
    excerpt:
      "Revolutionary artificial intelligence technology now helps personalize learning experiences for every student.",
    content:
      "We're excited to announce the launch of our new AI-powered learning platform that adapts to each student's learning style and pace...",
    image: "/placeholder.svg?height=300&width=500&text=AI+Learning+Platform",
    category: "Technology",
    author: "Dr. Sarah Johnson",
    publishedAt: "2024-01-15",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: 2,
    title: "Partnership with Leading Tech Companies Announced",
    excerpt:
      "Strategic partnerships with Google, Microsoft, and Amazon will provide students with industry-relevant skills and certifications.",
    content:
      "Edubin is proud to announce strategic partnerships with major technology companies to enhance our curriculum...",
    image: "/placeholder.svg?height=300&width=500&text=Tech+Partnership",
    category: "Partnership",
    author: "Mark Thompson",
    publishedAt: "2024-01-12",
    readTime: "3 min read",
    featured: false,
  },
  {
    id: 3,
    title: "New Campus Opens in Downtown Area",
    excerpt: "Our third campus location features state-of-the-art facilities and modern learning environments.",
    content:
      "We're thrilled to open our newest campus in the heart of downtown, featuring cutting-edge technology and collaborative spaces...",
    image: "/placeholder.svg?height=300&width=500&text=New+Campus",
    category: "Campus",
    author: "Lisa Chen",
    publishedAt: "2024-01-10",
    readTime: "4 min read",
    featured: false,
  },
  {
    id: 4,
    title: "Student Achievement: International Coding Competition Winners",
    excerpt: "Our computer science students won first place in the Global Programming Challenge 2024.",
    content:
      "We're incredibly proud of our computer science students who represented Edubin at the international level...",
    image: "/placeholder.svg?height=300&width=500&text=Coding+Competition",
    category: "Achievement",
    author: "Prof. David Wilson",
    publishedAt: "2024-01-08",
    readTime: "6 min read",
    featured: true,
  },
  {
    id: 5,
    title: "New Scholarship Program for Underrepresented Students",
    excerpt: "Comprehensive scholarship program aims to increase diversity and accessibility in higher education.",
    content:
      "Edubin is committed to making quality education accessible to all students, regardless of their background...",
    image: "/placeholder.svg?height=300&width=500&text=Scholarship+Program",
    category: "Scholarship",
    author: "Dr. Maria Rodriguez",
    publishedAt: "2024-01-05",
    readTime: "4 min read",
    featured: false,
  },
  {
    id: 6,
    title: "Research Breakthrough in Sustainable Technology",
    excerpt: "Faculty and students collaborate on groundbreaking research in renewable energy solutions.",
    content:
      "Our engineering department has made significant progress in developing more efficient solar panel technology...",
    image: "/placeholder.svg?height=300&width=500&text=Research+Breakthrough",
    category: "Research",
    author: "Dr. James Anderson",
    publishedAt: "2024-01-03",
    readTime: "7 min read",
    featured: false,
  },
]

const categories = ["All", "Technology", "Partnership", "Campus", "Achievement", "Scholarship", "Research"]

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredNews = newsData.filter((article) => {
    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredNews = filteredNews.filter((article) => article.featured)
  const regularNews = filteredNews.filter((article) => !article.featured)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Latest News</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/docs" className="hover:text-white">
                Docs
              </Link>
              <span className="mx-2">/</span>
              <span>News</span>
            </nav>
          </div>
        </div>
      </section>

      {/* News Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-12">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search news articles..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-orange-500 hover:bg-orange-600" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Featured News */}
          {featuredNews.length > 0 && (
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured News</h2>
              <div className="grid lg:grid-cols-2 gap-8">
                {featuredNews.map((article) => (
                  <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                    <div className="relative">
                      <Image
                        src={article.image || "/placeholder.svg"}
                        alt={article.title}
                        width={500}
                        height={300}
                        className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <Badge className="absolute top-4 right-4 bg-orange-500">{article.category}</Badge>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{article.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                      <Link href={`/docs/news/${article.id}`}>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3 hover:text-orange-500 cursor-pointer transition-colors">
                          {article.title}
                        </h3>
                      </Link>
                      <p className="text-gray-600 mb-4">{article.excerpt}</p>
                      <Link href={`/docs/news/${article.id}`}>
                        <Button variant="outline" size="sm">
                          Read More
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Regular News */}
          {regularNews.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Latest Updates</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regularNews.map((article) => (
                  <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                    <div className="relative">
                      <Image
                        src={article.image || "/placeholder.svg"}
                        alt={article.title}
                        width={400}
                        height={250}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <Badge className="absolute top-4 right-4 bg-orange-500">{article.category}</Badge>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                      <Link href={`/docs/news/${article.id}`}>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3 hover:text-orange-500 cursor-pointer transition-colors">
                          {article.title}
                        </h3>
                      </Link>
                      <p className="text-gray-600 mb-4 text-sm">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">{article.author}</span>
                        <Link href={`/docs/news/${article.id}`}>
                          <Button variant="outline" size="sm">
                            Read More
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {filteredNews.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No news articles found matching your criteria.</p>
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("All")
                }}
                variant="outline"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
