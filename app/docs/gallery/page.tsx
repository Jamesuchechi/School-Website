"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, ZoomIn } from "lucide-react"

const galleryData = [
  {
    id: 1,
    title: "Campus Library",
    category: "Campus",
    image: "/placeholder.svg?height=400&width=600&text=Campus+Library",
    description: "Our state-of-the-art library with thousands of books and digital resources.",
  },
  {
    id: 2,
    title: "Computer Lab",
    category: "Facilities",
    image: "/placeholder.svg?height=400&width=600&text=Computer+Lab",
    description: "Modern computer laboratory equipped with latest technology.",
  },
  {
    id: 3,
    title: "Science Laboratory",
    category: "Facilities",
    image: "/placeholder.svg?height=400&width=600&text=Science+Lab",
    description: "Well-equipped science laboratory for practical learning.",
  },
  {
    id: 4,
    title: "Graduation Ceremony 2024",
    category: "Events",
    image: "/placeholder.svg?height=400&width=600&text=Graduation+2024",
    description: "Annual graduation ceremony celebrating our students' achievements.",
  },
  {
    id: 5,
    title: "Student Lounge",
    category: "Campus",
    image: "/placeholder.svg?height=400&width=600&text=Student+Lounge",
    description: "Comfortable space for students to relax and socialize.",
  },
  {
    id: 6,
    title: "Tech Conference 2024",
    category: "Events",
    image: "/placeholder.svg?height=400&width=600&text=Tech+Conference",
    description: "Annual technology conference with industry experts.",
  },
  {
    id: 7,
    title: "Sports Complex",
    category: "Facilities",
    image: "/placeholder.svg?height=400&width=600&text=Sports+Complex",
    description: "Complete sports facility for various athletic activities.",
  },
  {
    id: 8,
    title: "Art Exhibition",
    category: "Events",
    image: "/placeholder.svg?height=400&width=600&text=Art+Exhibition",
    description: "Student art exhibition showcasing creative talents.",
  },
  {
    id: 9,
    title: "Auditorium",
    category: "Campus",
    image: "/placeholder.svg?height=400&width=600&text=Auditorium",
    description: "Main auditorium for lectures, presentations, and events.",
  },
]

const categories = ["All", "Campus", "Facilities", "Events"]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<(typeof galleryData)[0] | null>(null)

  const filteredImages =
    selectedCategory === "All" ? galleryData : galleryData.filter((item) => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Gallery</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/docs" className="hover:text-white">
                Docs
              </Link>
              <span className="mx-2">/</span>
              <span>Gallery</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-orange-500 hover:bg-orange-600" : ""}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white" />
                  </div>
                  <Badge className="absolute top-4 right-4 bg-orange-500">{item.category}</Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <Button
              variant="ghost"
              size="sm"
              className="absolute -top-12 right-0 text-white hover:text-gray-300"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </Button>
            <div className="bg-white rounded-lg overflow-hidden">
              <Image
                src={selectedImage.image || "/placeholder.svg"}
                alt={selectedImage.title}
                width={800}
                height={600}
                className="w-full h-auto"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-orange-500">{selectedImage.category}</Badge>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{selectedImage.title}</h3>
                <p className="text-gray-600">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
