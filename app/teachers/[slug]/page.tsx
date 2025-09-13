import { instructors, teacherDetails } from "@/lib/samples";
import Link from "next/link";
// import { useEffect } from "react";

export default async function TeacherDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const slug = (await params).slug;
  const teacher = instructors.find((t) => t.slug === slug);
  const details = teacherDetails?.[slug];
  // Sample awards/recognition
  const awards = [
    {
      title: "Best Educator Award",
      year: 2023,
      color: "bg-yellow-100 text-yellow-800",
    },
    {
      title: "Innovative Teaching Prize",
      year: 2022,
      color: "bg-blue-100 text-blue-800",
    },
  ];
  // Sample rating
  const rating = 4.8;

  if (!teacher) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-700">Teacher not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20 animate-fade-in">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{teacher.name}</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/teachers" className="hover:text-white">
                Teachers
              </Link>
              <span className="mx-2">/</span>
              <span>{teacher.name}</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Aside: Courses */}
          <aside className="lg:col-span-1 sticky top-8 self-start animate-slide-in-left">
            <div className="bg-orange-50 rounded-lg shadow p-6 mb-8">
              <h3 className="font-semibold text-lg mb-4 text-orange-700">
                Courses
              </h3>
              <ul className="space-y-3">
                {details?.courses?.map((c: string) => (
                  <li
                    key={c}
                    className="bg-white rounded p-3 shadow hover:shadow-md transition border-l-4 border-orange-500"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Card */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow p-8 animate-fade-in">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <img
                src={teacher.image || "/placeholder-user.jpg"}
                alt={teacher.name}
                className="w-48 h-48 object-cover rounded-full border-4 border-blue-200 shadow"
              />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">{teacher.name}</h2>
                <p className="text-gray-600 mb-2">{teacher.role}</p>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-yellow-500 font-bold">★</span>
                  <span className="font-semibold text-lg">{rating}</span>
                  <span className="text-gray-400 text-sm">/ 5.0</span>
                </div>
                <p className="text-gray-500 mb-4">{teacher.bio}</p>
                {details && (
                  <div className="mt-4">
                    <h3 className="font-semibold mb-2">About</h3>
                    <p className="text-gray-700 mb-2">{details.about}</p>
                  </div>
                )}
              </div>
            </div>
            {/* Awards/Recognition */}
            <div className="mt-8">
              <h3 className="font-semibold mb-4">Awards & Recognition</h3>
              <div className="flex flex-wrap gap-3">
                {awards.map((award) => (
                  <span
                    key={award.title}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${award.color}`}
                  >
                    {award.title} ({award.year})
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Aside: Recognition or Extra */}
          <aside className="lg:col-span-1 animate-slide-in-right">
            <div className="bg-blue-50 rounded-lg shadow p-6">
              <h3 className="font-semibold text-lg mb-4 text-blue-700">
                Recognition
              </h3>
              <ul className="space-y-2 text-blue-900">
                <li>Member, National Educators Association</li>
                <li>Keynote Speaker, EdTech Summit 2024</li>
                <li>10+ Published Research Papers</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
