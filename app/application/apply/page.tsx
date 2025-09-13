"use client";

import type React from "react";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  CalendarIcon,
  HelpCircle,
  FileText,
  Phone,
  Mail,
  User,
  CheckCircle,
} from "lucide-react";
import { format } from "date-fns";

export default function ApplyPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "+1",
    phoneNumber: "",
    gender: "",
    dateOfBirth: undefined as Date | undefined,
    attestation: "",
    hearAboutUs: "",
    createAccount: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Page Banner */}
        {/* from-green-600 to-green-500 */}
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <CheckCircle className="w-16 h-16 mx-auto mb-4" />
              <h1 className="text-4xl font-bold mb-4">
                Application Submitted!
              </h1>
              <p className="text-xl text-green-100">
                Thank you for your application. We'll review it and get back to
                you soon.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 max-w-2xl text-center">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  What's Next?
                </h2>
                <div className="space-y-4 text-left">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Application Review</h3>
                      <p className="text-gray-600 text-sm">
                        Our admissions team will review your application within
                        5-7 business days.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Email Confirmation</h3>
                      <p className="text-gray-600 text-sm">
                        You'll receive an email confirmation with your
                        application reference number.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">3</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Decision Notification</h3>
                      <p className="text-gray-600 text-sm">
                        We'll notify you of our decision via email and phone.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 space-y-4">
                  <Link href="/">
                    <Button className="w-full bg-orange-500 hover:bg-orange-600">
                      Return to Homepage
                    </Button>
                  </Link>
                  <Link href="/docs/faq">
                    <Button variant="outline" className="w-full bg-transparent">
                      View FAQ
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Application Form</h1>
            <p className="text-xl text-blue-100">
              Complete your application to join Edubin
            </p>
            <nav className="text-blue-200 mt-4">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/application" className="hover:text-white">
                Application
              </Link>
              <span className="mx-2">/</span>
              <span>Apply</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-6 h-6 text-orange-500" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Fields */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          required
                          value={formData.firstName}
                          onChange={(e) =>
                            handleInputChange("firstName", e.target.value)
                          }
                          placeholder="Enter your first name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          required
                          value={formData.lastName}
                          onChange={(e) =>
                            handleInputChange("lastName", e.target.value)
                          }
                          placeholder="Enter your last name"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        placeholder="Enter your email address"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <div className="flex gap-2">
                        <Select
                          value={formData.countryCode}
                          onValueChange={(value) =>
                            handleInputChange("countryCode", value)
                          }
                        >
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="+1">+1</SelectItem>
                            <SelectItem value="+44">+44</SelectItem>
                            <SelectItem value="+91">+91</SelectItem>
                            <SelectItem value="+86">+86</SelectItem>
                            <SelectItem value="+81">+81</SelectItem>
                            <SelectItem value="+49">+49</SelectItem>
                            <SelectItem value="+33">+33</SelectItem>
                          </SelectContent>
                        </Select>
                        <Input
                          id="phone"
                          required
                          value={formData.phoneNumber}
                          onChange={(e) =>
                            handleInputChange("phoneNumber", e.target.value)
                          }
                          placeholder="Enter your phone number"
                          className="flex-1"
                        />
                      </div>
                    </div>

                    {/* Gender */}
                    <div>
                      <Label>Gender *</Label>
                      <RadioGroup
                        value={formData.gender}
                        onValueChange={(value) =>
                          handleInputChange("gender", value)
                        }
                        className="flex gap-6 mt-2 flex-wrap"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="male" id="male" />
                          <Label htmlFor="male">Male</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="female" id="female" />
                          <Label htmlFor="female">Female</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="other" id="other" />
                          <Label htmlFor="other">Other</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem
                            value="prefer-not-to-say"
                            id="prefer-not-to-say"
                          />
                          <Label htmlFor="prefer-not-to-say">
                            Prefer not to say
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Date of Birth */}
                    <div>
                      <Label>Date of Birth *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal mt-2 bg-transparent"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.dateOfBirth
                              ? format(formData.dateOfBirth, "PPP")
                              : "Select your date of birth"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={formData.dateOfBirth}
                            onSelect={(date) =>
                              handleInputChange("dateOfBirth", date)
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Attestation */}
                    <div>
                      <Label htmlFor="attestation">
                        Why should your application be accepted? *
                      </Label>
                      <Textarea
                        id="attestation"
                        required
                        value={formData.attestation}
                        onChange={(e) =>
                          handleInputChange("attestation", e.target.value)
                        }
                        placeholder="Tell us why you want to join Edubin and what makes you a good candidate..."
                        rows={6}
                        className="mt-2"
                      />
                      <p className="text-sm text-gray-500 mt-1">
                        Minimum 100 words
                      </p>
                    </div>

                    {/* How did you hear about us */}
                    <div>
                      <Label htmlFor="hearAboutUs">
                        How did you hear about us? (Optional)
                      </Label>
                      <Select
                        value={formData.hearAboutUs}
                        onValueChange={(value) =>
                          handleInputChange("hearAboutUs", value)
                        }
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select an option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="search-engine">
                            Search Engine (Google, Bing, etc.)
                          </SelectItem>
                          <SelectItem value="social-media">
                            Social Media
                          </SelectItem>
                          <SelectItem value="friend-referral">
                            Friend/Family Referral
                          </SelectItem>
                          <SelectItem value="advertisement">
                            Advertisement
                          </SelectItem>
                          <SelectItem value="education-fair">
                            Education Fair
                          </SelectItem>
                          <SelectItem value="school-counselor">
                            School Counselor
                          </SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Create Account Checkbox */}
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="createAccount"
                        checked={formData.createAccount}
                        onCheckedChange={(checked) =>
                          handleInputChange("createAccount", checked)
                        }
                      />
                      <Label htmlFor="createAccount" className="text-sm">
                        Create an account for me to track my application status
                      </Label>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-6">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-orange-500 hover:bg-orange-600"
                        size="lg"
                      >
                        {isSubmitting
                          ? "Submitting Application..."
                          : "Submit Application"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sticky Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                {/* Application Help */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-orange-500" />
                      Need Help?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 gap-3 md:flex justify-between items-center">
                    <div className="gap-3">
                      <Link href="/docs/faq">
                        <Button
                          variant="outline"
                          className="w-full bg-transparent mb-1"
                        >
                          <HelpCircle className="w-4 h-4 mr-2 mb-1" />
                          View FAQ
                        </Button>
                      </Link>
                      <Link href="/contact">
                        <Button
                          variant="outline"
                          className="w-full bg-transparent"
                        >
                          <Mail className="w-4 h-4 mr-2" />
                          Contact Support
                        </Button>
                      </Link>
                    </div>
                    <div className="text-sm text-gray-600">
                      <p className="font-medium mb-2">Application Support:</p>
                      <div className="flex items-center gap-2 mb-1">
                        <Phone className="w-4 h-4" />
                        <span>+1 (555) 123-4567</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        <span>admissions@edubin.edu</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Application Requirements */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FileText className="w-5 h-5 text-orange-500" />
                      Requirements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• High school diploma or equivalent</li>
                      <li>• Valid identification document</li>
                      <li>• English proficiency (if applicable)</li>
                      <li>• Personal statement (minimum 100 words)</li>
                    </ul>
                    <Link href="/application" className="inline-block mt-4">
                      <Button variant="outline" size="sm">
                        View Full Requirements
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Application Tips */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Application Tips</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Fill out all required fields completely</li>
                      <li>• Double-check your contact information</li>
                      <li>• Write a compelling personal statement</li>
                      <li>• Save your progress regularly</li>
                      <li>• Submit before the deadline</li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Important Dates */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Important Dates</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-900">Fall 2024</h4>
                      <p className="text-sm text-gray-600">
                        Deadline: July 15, 2024
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Spring 2025</h4>
                      <p className="text-sm text-gray-600">
                        Deadline: December 15, 2024
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
