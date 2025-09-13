import Link from "next/link";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <Link href="/" className="text-2xl font-bold text-white mb-4 block">
              Edubin
            </Link>
            <p className="text-gray-300 mb-6">
              Gravida nibh vel velit auctor aliquetn quibibendum auci elit cons
              equat ipsutis sem nibh id elit. Duis sed odio sit amet nibh
              vulputate.
            </p>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="text-gray-300 hover:text-orange-500 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:text-orange-500 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:text-orange-500 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:text-orange-500 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Sitemap */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Sitemap</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-3">
                <Link
                  href="/"
                  className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 mr-1" />
                  Home
                </Link>
                <Link
                  href="/about"
                  className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 mr-1" />
                  About us
                </Link>
                <Link
                  href="/courses"
                  className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 mr-1" />
                  Courses
                </Link>
                <Link
                  href="/blog"
                  className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 mr-1" />
                  News
                </Link>
                <Link
                  href="/events"
                  className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 mr-1" />
                  Event
                </Link>
              </div>
              <div className="space-y-3">
                <Link
                  href="#"
                  className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 mr-1" />
                  Gallery
                </Link>
                <Link
                  href="/shop"
                  className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 mr-1" />
                  Shop
                </Link>
                <Link
                  href="/teachers"
                  className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 mr-1" />
                  Teachers
                </Link>
                <Link
                  href="#"
                  className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 mr-1" />
                  Support
                </Link>
                <Link
                  href="/contact"
                  className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 mr-1" />
                  Contact
                </Link>
              </div>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Support</h3>
            <div className="space-y-3">
              <Link
                href="/faq"
                className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
              >
                <ChevronRight className="w-4 h-4 mr-1" />
                FAQs
              </Link>
              <Link
                href="#"
                className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
              >
                <ChevronRight className="w-4 h-4 mr-1" />
                Privacy
              </Link>
              <Link
                href="#"
                className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
              >
                <ChevronRight className="w-4 h-4 mr-1" />
                Policy
              </Link>
              <Link
                href="#"
                className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
              >
                <ChevronRight className="w-4 h-4 mr-1" />
                Support
              </Link>
              <Link
                href="#"
                className="flex items-center text-gray-300 hover:text-orange-500 transition-colors"
              >
                <ChevronRight className="w-4 h-4 mr-1" />
                Documentation
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <p className="text-gray-300">
                  143 castle road 517 district, kiyev port south Canada
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <p className="text-gray-300">+3 123 456 789</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <p className="text-gray-300">info@yourmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 . All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Built with Next.js and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
