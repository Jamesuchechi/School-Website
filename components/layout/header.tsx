"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Menu,
  Search,
  ShoppingBag,
  Phone,
  Mail,
  MapPin,
  Clock,
  X,
} from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Courses", href: "/courses" },
    { name: "Events", href: "/events" },
    { name: "Teachers", href: "/teachers" },
    { name: "Blog", href: "/blog" },
    // { name: "Shop", href: "/shop" },
    { name: "Contact", href: "/contact" },
  ];

  const router = useRouter();

  return (
    <header
      className={`shadow-sm transition-all duration-300 ${
        isSticky ? "fixed top-0 left-0 w-full z-50 bg-white" : "bg-white"
      }`}
    >
      {/* Top Bar - Hidden on mobile */}
      <div className="bg-gray-100 py-2 hidden lg:block">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>127/5 Mark street, New York</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@yourmail.com</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Opening Hours: Monday to Saturday - 8 AM to 5 PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="py-3 md:py-4">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="text-xl md:text-2xl font-bold text-blue-900"
              >
                Edubin
              </Link>
            </div>

            {/* Desktop Header Info */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-orange-500" />
                  <div>
                    <p className="text-gray-600">Need Help? call us free</p>
                    <p className="font-semibold">321 325 5678</p>
                  </div>
                </div>
              </div>
              <Button
                className="bg-orange-500 hover:bg-orange-600"
                onClick={() => router.push("/application")}
              >
                Apply Now
              </Button>
            </div>

            {/* Mobile Header Actions */}
            <div className="flex items-center gap-2 lg:hidden">
              <Button
                className="bg-orange-500 hover:bg-orange-600 text-sm px-3 py-2"
                onClick={() => router.push("/application")}
                aria-label="Apply now"
              >
                Apply Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8 py-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="hover:text-orange-500 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Mobile Navigation */}
            <div className="flex items-center justify-between w-full lg:w-auto py-3 lg:py-4">
              <div className="flex items-center gap-4 lg:hidden">
                <span className="text-sm font-medium">Menu</span>
              </div>

              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:text-orange-500 p-2"
                >
                  <Search className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:text-orange-500 relative p-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    0
                  </span>
                </Button>

                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                  <SheetTrigger asChild className="lg:hidden">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white p-2"
                    >
                      <Menu className="w-5 h-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent
                    side="right"
                    className="w-80 bg-blue-900 text-white border-blue-800 overflow-autos p-0"
                  >
                    <div className="flex items-center justify-between mb-8 px-4">
                      <Link href="/" className="text-xl font-bold text-white">
                        Edubin
                      </Link>
                      {/* <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsOpen(false)}
                        className="text-white hover:text-orange-500 p-2"
                      >
                        <X className="w-5 h-5" />
                      </Button> */}
                    </div>
                    <div className="h-[90%] overflow-auto p-4">
                      {/* Mobile Contact Info */}
                      <div className="mb-8 p-4 bg-blue-800 rounded-lg">
                        <div className="space-y-3 text-sm">
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-orange-500" />
                            <span>321 325 5678</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-orange-500" />
                            <span>info@yourmail.com</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-orange-500" />
                            <span>127/5 Mark street, New York</span>
                          </div>
                        </div>
                      </div>

                      {/* Mobile Navigation Links */}
                      <div className="flex flex-col space-y-1">
                        {navigation.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="text-lg py-3 px-4 hover:text-orange-500 hover:bg-blue-800 rounded-lg transition-all duration-200"
                            onClick={() => setIsOpen(false)}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>

                      {/* Mobile Apply Button */}
                      <div className="mt-8">
                        <Button className="w-full bg-orange-500 hover:bg-orange-600">
                          Apply Now
                        </Button>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
