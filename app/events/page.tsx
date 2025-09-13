"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, MapPin } from "lucide-react";

const eventsData = [
  {
    id: 1,
    title: "Campus Clean Workshop",
    date: "2 December 2018",
    time: "10:00 AM - 3:00 PM",
    location: "RC Auditorium",
    description:
      "Nam nec tellus a odio tincidunt auctor a ornare odionon mauris itae erat conuat",
    image: "/placeholder.svg?height=300&width=400&text=Event+1",
  },
  {
    id: 2,
    title: "Tech Summit",
    date: "5 December 2018",
    time: "10:00 AM - 3:00 PM",
    location: "New York City",
    description:
      "Nam nec tellus a odio tincidunt auctor a ornare odionon mauris itae erat conuat",
    image: "/placeholder.svg?height=300&width=400&text=Event+2",
  },
  {
    id: 3,
    title: "Environment Conference",
    date: "8 December 2018",
    time: "10:00 AM - 3:00 PM",
    location: "Online",
    description:
      "Nam nec tellus a odio tincidunt auctor a ornare odionon mauris itae erat conuat",
    image: "/placeholder.svg?height=300&width=400&text=Event+3",
  },
  {
    id: 4,
    title: "AI Workshop",
    date: "12 December 2018",
    time: "10:00 AM - 3:00 PM",
    location: "San Francisco",
    description:
      "Nam nec tellus a odio tincidunt auctor a ornare odionon mauris itae erat conuat",
    image: "/placeholder.svg?height=300&width=400&text=Event+4",
  },
  {
    id: 5,
    title: "Design Thinking Seminar",
    date: "15 December 2018",
    time: "10:00 AM - 3:00 PM",
    location: "London",
    description:
      "Nam nec tellus a odio tincidunt auctor a ornare odionon mauris itae erat conuat",
    image: "/placeholder.svg?height=300&width=400&text=Event+5",
  },
  {
    id: 6,
    title: "Leadership Conference",
    date: "19 December 2018",
    time: "10:00 AM - 3:00 PM",
    location: "Paris",
    description:
      "Nam nec tellus a odio tincidunt auctor a ornare odionon mauris itae erat conuat",
    image: "/placeholder.svg?height=300&width=400&text=Event+6",
  },
];

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Events</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span>Events</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {eventsData.map((event) => (
              <Card
                key={event.id}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative">
                  <Image
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                  </div>
                  <Link href={`/events/${event.id}`}>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-orange-500 cursor-pointer">
                      {event.title}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mt-4">{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                Previous
              </Button>
              <Button size="sm">1</Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
