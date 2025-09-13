import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AboutPage() {
  const stats = [
    { number: "30,000+", label: "Students enrolled" },
    { number: "41,000+", label: "Courses Uploaded" },
    { number: "11,000+", label: "People certified" },
    { number: "39,000+", label: "Global Teachers" },
  ]

  const features = [
    {
      number: "01",
      title: "Why Choose us",
      description:
        "Lorem ipsum gravida nibh vel velit auctor aliquetn sollicitudirem quibibendum auci elit sollicitudirem quibibendum auci",
    },
    {
      number: "02",
      title: "Our Mission",
      description:
        "Lorem ipsum gravida nibh vel velit auctor aliquetn sollicitudirem quibibendum auci elit sollicitudirem quibibendum auci",
    },
    {
      number: "03",
      title: "Our Vision",
      description:
        "Lorem ipsum gravida nibh vel velit auctor aliquetn sollicitudirem quibibendum auci elit sollicitudirem quibibendum auci",
    },
  ]

  const teachers = [
    { name: "Mark Allen", role: "Vice Chancellor" },
    { name: "David Card", role: "Pro Chancellor" },
    { name: "Rebeka Alig", role: "Pro Chancellor" },
    { name: "Hanna Bein", role: "Aerobics Head" },
    { name: "John Smith", role: "Professor" },
    { name: "Sarah Johnson", role: "Assistant Professor" },
    { name: "Michael Brown", role: "Lecturer" },
    { name: "Emily Davis", role: "Research Head" },
  ]

  const testimonials = [
    {
      name: "Rubina Helen",
      role: "BSc, Engineering",
      quote:
        "Aliquetn sollicitudirem quibibendum auci elit cons equat ipsutis sem nibh id elit. Duis sed odio sit amet sem nibh id elit sollicitudirem",
    },
    {
      name: "John Smith",
      role: "MBA, Business",
      quote:
        "Aliquetn sollicitudirem quibibendum auci elit cons equat ipsutis sem nibh id elit. Duis sed odio sit amet sem nibh id elit sollicitudirem",
    },
    {
      name: "Sarah Johnson",
      role: "PhD, Computer Science",
      quote:
        "Aliquetn sollicitudirem quibibendum auci elit cons equat ipsutis sem nibh id elit. Duis sed odio sit amet sem nibh id elit sollicitudirem",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">About Us</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span>About Us</span>
            </nav>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">About us</Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Welcome to Edubin</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Lorem ipsum gravida nibh vel velit auctor aliquetn sollicitudirem quibibendum auci elit cons equat
                  ipsutis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi
                  accumsan ipsum velit. Nam nec tellus a odio tincidunt mauris.
                </p>
                <p>
                  auci elit cons equat ipsutis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet
                  mauris. Morbi accumsan ipsum velit. Nam nec tellus a odio tincidunt mauris
                </p>
              </div>
            </div>
            <div>
              <Image
                src="/placeholder.svg?height=400&width=600&text=About+Us+Image"
                alt="About us"
                width={600}
                height={400}
                className="w-full h-80 object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-orange-500 mb-4">{feature.number}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-900 text-white relative">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <p className="text-blue-200">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Featured Teachers</Badge>
            <h2 className="text-4xl font-bold text-gray-900">Meet Our teachers</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teachers.map((teacher, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4"></div>
                  <Link href="/teachers/1">
                    <h3 className="font-semibold text-gray-900 hover:text-orange-500 cursor-pointer">{teacher.name}</h3>
                  </Link>
                  <p className="text-sm text-gray-500">{teacher.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-blue-900 text-white relative">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <Badge className="mb-4">Testimonial</Badge>
            <h2 className="text-4xl font-bold">What they say</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/10 border-white/20 text-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-gray-300 rounded-full flex-shrink-0"></div>
                    <div className="text-4xl text-orange-500">"</div>
                  </div>
                  <p className="mb-4 text-blue-100">{testimonial.quote}</p>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-blue-200">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="text-center">
                <div className="w-24 h-12 bg-gray-300 rounded mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
