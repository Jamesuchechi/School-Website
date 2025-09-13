"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"

const categories = [
  { name: "Literature", color: "bg-red-500", icon: "📚" },
  { name: "Language", color: "bg-blue-500", icon: "🌐" },
  { name: "Business", color: "bg-green-500", icon: "📈" },
  { name: "Science", color: "bg-purple-500", icon: "🔬" },
  { name: "Technology", color: "bg-yellow-500", icon: "💻" },
  { name: "Arts", color: "bg-pink-500", icon: "🎨" },
]

export function CategoryCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerPage = 3

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + itemsPerPage >= categories.length ? 0 : prev + itemsPerPage))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev - itemsPerPage < 0 ? Math.max(0, categories.length - itemsPerPage) : prev - itemsPerPage,
    )
  }

  const visibleCategories = categories.slice(currentIndex, currentIndex + itemsPerPage)

  return (
    <div className="relative bg-blue-900 text-white py-12 -mt-20 mx-4 md:mx-8 lg:mx-16 rounded-lg shadow-2xl z-10">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Best platform to learn everything</h2>
          </div>
          <div className="relative">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={prevSlide}
                className="text-white hover:bg-white/20 p-2 rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              <div className="flex gap-4 flex-1 justify-center">
                {visibleCategories.map((category, index) => (
                  <Link key={`${category.name}-${currentIndex + index}`} href="/courses">
                    <Card className="text-center hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-2 bg-white">
                      <CardContent className="p-6">
                        <div
                          className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4 transition-transform duration-300 hover:scale-110`}
                        >
                          {category.icon}
                        </div>
                        <h3 className="font-semibold text-gray-900">{category.name}</h3>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={nextSlide}
                className="text-white hover:bg-white/20 p-2 rounded-full"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
