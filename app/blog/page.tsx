"use client";

import { useState } from "react";
import { blogPosts } from "@/lib/samples";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { timeAgo } from "@/lib/utils";
import {
  Calendar,
  Eye,
  Clock,
  Grid3X3,
  List,
  Search,
  Tag,
  Filter,
} from "lucide-react";

function getReadTime(content: string) {
  const words = content.replace(/<[^>]+>/g, "").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

const categories = ["All", "EdTech", "Online Learning", "Productivity"];

export default function BlogPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCategories, setShowCategories] = useState(false);
  const [sort, setSort] = useState("date");
  const [page, setPage] = useState(1);
  const perPage = 6;

  let filtered = blogPosts.filter(
    (p) =>
      (category === "All" ||
        (p.categories && p.categories.includes(category))) &&
      (p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.excerpt?.toLowerCase().includes(search.toLowerCase()))
  );
  if (sort === "date")
    filtered = filtered.sort((a, b) => b.date.localeCompare(a.date));
  if (sort === "views")
    filtered = filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
  const totalPages = Math.ceil(filtered.length / perPage);
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20 animate-fade-in">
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

      {/* Controls */}
      <section className="py-6">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
            <span className="text-sm text-gray-600">
              Showing {paged.length} of {filtered.length} Results
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Input
              placeholder="Search blog..."
              className="w-64"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button size="sm" variant="outline">
              <Search className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowCategories((v) => !v)}
            >
              <Tag className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                /* open advanced filter modal here */
              }}
            >
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
        {/* Categories Dropdown */}
        {showCategories && (
          <div className="container mx-auto px-4 mb-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={cat === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setCategory(cat);
                    setShowCategories(false);
                  }}
                >
                  <Tag className="w-4 h-4 mr-1" /> {cat}
                </Button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Blog List */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          {viewMode === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
              {paged.map((post) => (
                <Card
                  key={post.slug}
                  className="overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <img
                    src={post.image || "/placeholder.jpg"}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <CardContent className="p-6">
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="text-xl font-bold mb-2 hover:text-orange-500 cursor-pointer">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-gray-600 mb-2">By {post.author}</p>
                    <p className="text-gray-500 text-sm mb-4">
                      {post.excerpt?.slice(0, 80)}...
                    </p>
                    {/* Pills/Badges at footer */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                        title={post.date}
                      >
                        <span>{timeAgo(post.date)}</span>
                      </Badge>
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Clock className="w-3 h-3" />{" "}
                        {getReadTime(post.content)} min read
                      </Badge>
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3" /> {post.views || 0} views
                      </Badge>
                      {post.categories?.map((cat) => (
                        <Badge
                          key={cat}
                          variant="secondary"
                          className="flex items-center gap-1"
                        >
                          <Tag className="w-3 h-3" /> {cat}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-6 animate-fade-in">
              {paged.map((post) => (
                <Card
                  key={post.slug}
                  className="overflow-hidden hover:shadow-lg transition-shadow flex"
                >
                  <img
                    src={post.image || "/placeholder.jpg"}
                    alt={post.title}
                    className="w-40 h-40 object-cover"
                  />
                  <CardContent className="p-6 flex-1">
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="text-xl font-bold mb-2 hover:text-orange-500 cursor-pointer">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-gray-600 mb-2">By {post.author}</p>
                    <p className="text-gray-500 text-sm mb-4">
                      {post.excerpt?.slice(0, 80)}...
                    </p>
                    {/* Pills/Badges at footer */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                        title={post.date}
                      >
                        <span>{timeAgo(post.date)}</span>
                      </Badge>
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Clock className="w-3 h-3" />{" "}
                        {getReadTime(post.content)} min read
                      </Badge>
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3" /> {post.views || 0} views
                      </Badge>
                      {post.categories?.map((cat) => (
                        <Badge
                          key={cat}
                          variant="secondary"
                          className="flex items-center gap-1"
                        >
                          <Tag className="w-3 h-3" /> {cat}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="flex justify-center mt-12">
            <div className="flex items-center gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`px-3 py-1 rounded ${
                    page === i + 1 ? "bg-blue-600 text-white" : "bg-gray-200"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
