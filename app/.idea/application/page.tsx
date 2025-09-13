"use client";

import Link from "next/link";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

type event = {
  target: any;
  preventDefault: () => void;
};

export default function ApplicationPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    attestation: "",
    heard: "",
    createAccount: false,
  });

  function handleChange(e: event) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(e: event) {
    e.preventDefault();
    // TODO: handle form submission
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Application</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span>Application</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Application Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Application Flow */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Application Flow</h2>
                  <ol className="list-decimal ml-6 space-y-2 text-gray-700">
                    <li>
                      Review requirements and download the application guide.
                    </li>
                    <li>Fill out the application form below.</li>
                    <li>Submit your application and await confirmation.</li>
                  </ol>
                </CardContent>
              </Card>
              {/* Application Requirements */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Requirements</h2>
                  <ul className="list-disc ml-6 space-y-2 text-gray-700">
                    <li>Valid personal information</li>
                    <li>Completed attestation</li>
                    <li>Minimum age: 18 years</li>
                  </ul>
                  <a
                    href="/files/application-requirements.pdf"
                    download
                    className="text-blue-600 underline mt-4 block"
                  >
                    Download requirements PDF
                  </a>
                </CardContent>
              </Card>
              {/* Link to FAQ */}
              <div className="mb-6">
                <Link
                  href="/faq"
                  className="text-orange-500 hover:underline font-medium"
                >
                  Go to FAQ page
                </Link>
              </div>
              {/* Application Form */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Application Form</h2>
                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        placeholder="First Name"
                        required
                      />
                      <Input
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        placeholder="Last Name"
                        required
                      />
                    </div>
                    <Input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email"
                      type="email"
                      required
                    />
                    <Input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone Number (e.g. +1 234567890)"
                      required
                    />
                    <div className="grid md:grid-cols-2 gap-4">
                      <select
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        className="border rounded px-3 py-2 w-full"
                        required
                      >
                        <option value="">Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                      <Input
                        name="dob"
                        value={form.dob}
                        onChange={handleChange}
                        placeholder="Date of Birth"
                        type="date"
                        required
                      />
                    </div>
                    <textarea
                      name="attestation"
                      value={form.attestation}
                      onChange={handleChange}
                      placeholder="Why should your application be accepted?"
                      rows={4}
                      className="border rounded px-3 py-2 w-full"
                      required
                    />
                    <Input
                      name="heard"
                      value={form.heard}
                      onChange={handleChange}
                      placeholder="How did you hear about us? (optional)"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="createAccount"
                        checked={form.createAccount}
                        onChange={handleChange}
                      />
                      <label htmlFor="createAccount" className="text-gray-700">
                        Create account for me
                      </label>
                    </div>
                    <Button className="bg-orange-500 hover:bg-orange-600 w-full">
                      Submit Application
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
            {/* Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">
                    Contemporary Information
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-orange-500" />
                      <span>Applications open: July 1, 2025</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-orange-500" />
                      <span>Deadline: August 15, 2025</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Status:</span>
                      <span className="text-green-600 font-semibold">Open</span>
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
