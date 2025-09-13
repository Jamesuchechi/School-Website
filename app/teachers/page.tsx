import { instructors, teacherDetails } from "@/lib/samples";
import Link from "next/link";

export default function TeachersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Our Teachers</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span>Teachers</span>
            </nav>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {instructors.map((teacher) => (
              <Link
                key={teacher.slug}
                href={`/teachers/${teacher.slug}`}
                className="block bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
              >
                <img
                  src={teacher.image || "/placeholder-user.jpg"}
                  alt={teacher.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-2">{teacher.name}</h2>
                  <p className="text-gray-600 mb-2">{teacher.role}</p>
                  <p className="text-gray-500 text-sm">
                    {teacher.bio?.slice(0, 80)}...
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
