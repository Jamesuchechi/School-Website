"use client";

import { blogPosts } from "@/lib/samples";
import Link from "next/link";

function getReadTime(content: string) {
  // Simple word count based estimate (200wpm)
  const words = content.replace(/<[^>]+>/g, "").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export default async function BlogDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const slug = (await params).slug;
  const post = blogPosts.find((p) => p.slug === slug);
  // Simulate view count
  const views = 1234;
  const readTime = post ? getReadTime(post.content) : 1;
  // Simulate outline
  const outline = post
    ? post.content
        .match(/<h[2-3][^>]*>(.*?)<\/h[2-3]>/g)
        ?.map((h) => h.replace(/<[^>]+>/g, ""))
    : [];
  // Simulate suggested posts
  const suggested = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-700">
          Blog post not found
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20 animate-fade-in">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
              <span className="mx-2">/</span>
              <span>{post.title}</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-6 gap-8">
          {/* Sticky Outline */}
          <aside className="lg:col-span-1 hidden lg:block sticky top-8 self-start animate-slide-in-left">
            <div className="bg-orange-50 rounded-lg shadow p-6 mb-8">
              <h3 className="font-semibold text-lg mb-4 text-orange-700">
                Summary
              </h3>
              <ul className="space-y-2 text-sm">
                {outline && outline.length > 0 ? (
                  outline.map((h, i) => (
                    <li key={i} className="text-orange-900">
                      {h}
                    </li>
                  ))
                ) : (
                  <li>No outline available</li>
                )}
              </ul>
            </div>
          </aside>

          {/* Main Blog Card */}
          <div className="lg:col-span-4 bg-white rounded-lg shadow p-8 animate-fade-in">
            <img
              src={post.image || "/placeholder.jpg"}
              alt={post.title}
              className="w-full h-64 object-cover rounded mb-6"
            />
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                {post.date}
              </span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                {readTime} min read
              </span>
              <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-semibold">
                {views} views
              </span>
            </div>
            <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
            <div
              className="text-gray-700 mb-4"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            {/* Comments Section */}
            <div className="mt-12">
              <h3 className="font-semibold text-lg mb-4">Comments</h3>
              <div className="bg-gray-50 rounded p-4 mb-2">
                No comments yet. Be the first to comment!
              </div>
              <form className="flex flex-col gap-3 mt-2">
                <textarea
                  className="border rounded p-2"
                  placeholder="Write a comment..."
                  rows={3}
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-max"
                >
                  Post Comment
                </button>
              </form>
            </div>
          </div>

          {/* Author Card */}
          <aside className="lg:col-span-1 animate-slide-in-right">
            <div className="bg-blue-50 rounded-lg shadow p-6 mb-8">
              <h3 className="font-semibold text-lg mb-4 text-blue-700">
                Author
              </h3>
              <div className="flex flex-col items-center">
                <img
                  src="/placeholder-user.jpg"
                  alt={post.author}
                  className="w-20 h-20 rounded-full mb-2"
                />
                <span className="font-bold text-blue-900">{post.author}</span>
                <span className="text-xs text-blue-600">Contributor</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Suggested Posts */}
        <div className="container mx-auto px-4 mt-16 animate-fade-in">
          <h3 className="text-xl font-bold mb-6">Suggested Posts</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {suggested.map((s) => (
              <Link
                key={s.slug}
                href={`/blog/${s.slug}`}
                className="block bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
              >
                <img
                  src={s.image || "/placeholder.jpg"}
                  alt={s.title}
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <h4 className="text-lg font-bold mb-1">{s.title}</h4>
                  <span className="text-xs text-gray-500">By {s.author}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
