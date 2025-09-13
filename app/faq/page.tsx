"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">FAQ</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span>FAQ</span>
            </nav>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-2">How do I apply?</h3>
                      <p className="text-gray-700">
                        Visit the application page and follow the steps
                        outlined.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">
                        What are the requirements?
                      </h3>
                      <p className="text-gray-700">
                        See the requirements section on the application page or
                        download the requirements PDF.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">
                        Can I contact support?
                      </h3>
                      <p className="text-gray-700">
                        Yes, you can reach out to us via the contact page.
                      </p>
                    </div>
                  </div>
                  <div className="mt-8">
                    <Link
                      href="/contact"
                      className="text-orange-500 hover:underline font-medium"
                    >
                      Can't find what you are looking for? Reach out to us.
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
            {/* Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                  <div className="space-y-3 text-sm">
                    <Link
                      href="/application"
                      className="text-blue-600 hover:underline block"
                    >
                      Application Page
                    </Link>
                    <Link
                      href="/contact"
                      className="text-blue-600 hover:underline block"
                    >
                      Contact Page
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
