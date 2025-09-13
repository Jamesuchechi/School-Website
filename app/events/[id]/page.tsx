"use client";

import Link from "next/link";
import Image from "next/image";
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

export default function EventDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const event = eventsData.find((e) => e.id === Number(params.id));

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-700">Event not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/events" className="hover:text-white">
                Events
              </Link>
              <span className="mx-2">/</span>
              <span>{event.title}</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Event Details */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h1 className="text-3xl font-bold mb-2">{event.title}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-yellow-500" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-yellow-500" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-yellow-500" />
                  <span>{event.location}</span>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden mb-4">
                <Image
                  src={event.image || "/placeholder.svg"}
                  alt={event.title}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover"
                />
              </div>
              <p className="text-gray-600 mb-6">
                Accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia
                voluptas sit aspernatur aut odit aut fugit, sed quia
                consequuntur magni dolores eos qui ratione voluptatem sequi
                nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor
                sit amet, consectetur, adipisci velit, sed quia non numquam eius
                modi tempora incidunt ut labore et dolore magnam aliquam quaerat
                voluptatem. Ut enim ad minima veniam
              </p>
            </div>
            {/* Sidebar */}
            <div className="space-y-6">
              {/* Countdown & Booking */}
              <Card className="bg-blue-900 text-white">
                <CardContent className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold">00</div>
                        <div className="text-xs">Days</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">00</div>
                        <div className="text-xs">Hours</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">00</div>
                        <div className="text-xs">Minutes</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">00</div>
                        <div className="text-xs">Seconds</div>
                      </div>
                    </div>
                  </div>
                  <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-semibold py-2 rounded transition">
                    Book Your Seat
                  </button>
                </CardContent>
              </Card>
              {/* Event Info */}
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-700">
                      <span className="font-semibold">Start Time</span>
                      <span className="ml-auto text-sm">12:00 Am</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <span className="font-semibold">Finish Time</span>
                      <span className="ml-auto text-sm">05:00 Am</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <span className="font-semibold">Address</span>
                      <span className="ml-auto text-sm">
                        Street Park, America
                      </span>
                    </div>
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
