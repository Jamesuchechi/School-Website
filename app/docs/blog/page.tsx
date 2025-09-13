"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, User, FileText, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

const blogPosts = [
  {
    id: 1,
    title: "Few tips for get better results in examination",
    date: "25 Dec 2018",
    author: "Mark Anthem",
    category: "Education",
    description:
      "Lorem ipsum gravida nibh vel velit auctor aliquetn sollicitudirem quibibendum auci elit cons equat ipsutis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum velit. Nam nec tellus.",
    image: "/placeholder.svg?height=300&width=400&text=Blog+Post+1",
  },
  {
    id: 2,
    title: "Few tips for get better results in examination",
    date: "28 Dec 2018",
    author: "Sarah Johnson",
    category: "Technology",
    description:
      "Lorem ipsum gravida nibh vel velit auctor aliquetn sollicitudirem quibibendum auci elit cons equat ipsutis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum velit. Nam nec tellus.",
    image: "/placeholder.svg?height=300&width=400&text=Blog+Post+2",
  },
]

const popularPosts = [
  {
    id: 1,
    title: "Introduction to languages",
    date: "20 Dec 2018",
    image: "/placeholder.svg?height=80&width=120&text=Post+1",
  },
  {
    id: 2,
    title: "How to build a game with java",
    date: "10 Dec 2018",
    image: "/placeholder.svg?height=80&width=120&text=Post+2",
  },
  {
    id: 3,
    title: "Basic accounting from primary",
    date: "07 Dec 2018",
    image: "/placeholder.svg?height=80&width=120&text=Post+3",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Blog</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span>Blog</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      <span>{post.category}</span>
                    </div>
                  </div>
                  <Link href={`/blog/${post.id}`}>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-orange-500 cursor-pointer">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-gray-600">{post.description}</p>
                </CardContent>
              </Card>
            ))}

            {/* Pagination */}
            <div className="flex justify-center">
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

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Search Widget */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Search</h3>
                <div className="relative">
                  <Input placeholder="Search" className="pr-10" />
                  <Button className="absolute top-1/2 right-2 -translate-y-1/2" size="sm">
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Categories Widget */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Categories</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="#" className="hover:text-orange-500">
                      Frontend
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-orange-500">
                      Backend
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-orange-500">
                      Photography
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-orange-500">
                      Technology
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-orange-500">
                      GMET
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-orange-500">
                      Language
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-orange-500">
                      Science
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-orange-500">
                      Accounting
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Popular Posts Widget */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Popular Posts</h3>
                <ul className="space-y-4">
                  {popularPosts.map((post) => (
                    <li key={post.id}>
                      <Link href={`/blog/${post.id}`} className="flex gap-4">
                        <Image
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          width={120}
                          height={80}
                          className="w-32 h-20 object-cover rounded"
                        />
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 hover:text-orange-500 cursor-pointer">
                            {post.title}
                          </h4>
                          <p className="text-xs text-gray-500">{post.date}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
