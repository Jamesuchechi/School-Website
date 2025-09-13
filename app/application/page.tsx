"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Download,
  HelpCircle,
  FileText,
  Users,
  Clock,
  Award,
} from "lucide-react";

const applicationSteps = [
  {
    step: 1,
    title: "Review Requirements",
    description: "Check eligibility criteria and required documents",
    icon: FileText,
    completed: false,
  },
  {
    step: 2,
    title: "Prepare Documents",
    description: "Gather all necessary documents and certificates",
    icon: Download,
    completed: false,
  },
  {
    step: 3,
    title: "Complete Application",
    description: "Fill out the online application form",
    icon: Users,
    completed: false,
  },
  {
    step: 4,
    title: "Submit & Wait",
    description: "Submit application and wait for review",
    icon: Clock,
    completed: false,
  },
  {
    step: 5,
    title: "Receive Decision",
    description: "Get notification about application status",
    icon: Award,
    completed: false,
  },
];

const requirements = [
  "High school diploma or equivalent",
  "Official transcripts from previous institutions",
  "English proficiency test scores (TOEFL/IELTS for international students)",
  "Personal statement or essay",
  "Letters of recommendation (2-3)",
  "Valid identification document",
  "Passport-size photographs",
  "Application fee payment",
];

const downloadableFiles = [
  {
    name: "Application Requirements Checklist",
    description: "Complete list of required documents and eligibility criteria",
    fileType: "PDF",
    size: "2.3 MB",
  },
  {
    name: "Personal Statement Guidelines",
    description: "Tips and guidelines for writing your personal statement",
    fileType: "PDF",
    size: "1.8 MB",
  },
  {
    name: "International Student Guide",
    description:
      "Special requirements and procedures for international applicants",
    fileType: "PDF",
    size: "3.1 MB",
  },
];

export default function ApplicationPage() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Apply to Edubin</h1>
            <p className="text-xl text-blue-100 mb-6">
              Start your educational journey with us today
            </p>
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

      {/* Application Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Application Steps */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-orange-500" />
                    Application Process
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {applicationSteps.map((step, index) => {
                      const Icon = step.icon;
                      const isActive = currentStep === step.step;
                      const isCompleted = step.step < currentStep;

                      return (
                        <div key={step.step} className="flex items-start gap-4">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                              isCompleted
                                ? "bg-green-500 text-white"
                                : isActive
                                ? "bg-orange-500 text-white"
                                : "bg-gray-200 text-gray-500"
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle className="w-6 h-6" />
                            ) : (
                              <Icon className="w-6 h-6" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3
                                className={`font-semibold ${
                                  isActive ? "text-orange-500" : "text-gray-900"
                                }`}
                              >
                                Step {step.step}: {step.title}
                              </h3>
                              {isActive && (
                                <Badge className="bg-orange-500">Current</Badge>
                              )}
                              {isCompleted && (
                                <Badge className="bg-green-500">
                                  Completed
                                </Badge>
                              )}
                            </div>
                            <p className="text-gray-600">{step.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-6 h-6 text-orange-500" />
                    Application Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {requirements.map((requirement, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{requirement}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Downloadable Resources */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-6 h-6 text-orange-500" />
                    Downloadable Resources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {downloadableFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors flex-wrap gap-3"
                      >
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">
                            {file.name}
                          </h4>
                          <p className="text-sm text-gray-600 mb-1">
                            {file.description}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Badge variant="outline">{file.fileType}</Badge>
                            <span>{file.size}</span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          className="bg-orange-500 hover:bg-orange-600"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* CTA to Application Form */}
              <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-4">Ready to Apply?</h3>
                  <p className="mb-6 text-orange-100">
                    Complete your application form and take the first step
                    towards your educational goals.
                  </p>
                  <Link href="/application/apply">
                    <Button
                      size="lg"
                      className="bg-white text-orange-500 hover:bg-gray-100"
                    >
                      Start Application
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Sticky Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                {/* Quick Links */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Links</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 gap-3 md:flex justify-between items-center">
                    <Link href="/application/apply">
                      <Button className="w-full bg-orange-500 hover:bg-orange-600 my-2">
                        Apply Now
                      </Button>
                    </Link>
                    <Link href="/docs/faq">
                      <Button
                        variant="outline"
                        className="w-full bg-transparent my-2"
                      >
                        <HelpCircle className="w-4 h-4 mr-2" />
                        View FAQ
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button
                        variant="outline"
                        className="w-full bg-transparent my-2"
                      >
                        Contact Support
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Application Deadlines */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Important Dates</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900">Fall 2024</h4>
                      <p className="text-sm text-gray-600">
                        Application Deadline: July 15, 2024
                      </p>
                      <p className="text-sm text-gray-600">
                        Classes Begin: September 1, 2024
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Spring 2025</h4>
                      <p className="text-sm text-gray-600">
                        Application Deadline: December 15, 2024
                      </p>
                      <p className="text-sm text-gray-600">
                        Classes Begin: January 15, 2025
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Need Help?</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Admissions Office
                      </h4>
                      <p className="text-sm text-gray-600">
                        Phone: +1 (555) 123-4567
                      </p>
                      <p className="text-sm text-gray-600">
                        Email: admissions@edubin.edu
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        Office Hours
                      </h4>
                      <p className="text-sm text-gray-600">
                        Monday - Friday: 9:00 AM - 5:00 PM
                      </p>
                      <p className="text-sm text-gray-600">
                        Saturday: 10:00 AM - 2:00 PM
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Application Tips */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Application Tips</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Submit your application early</li>
                      <li>• Double-check all required documents</li>
                      <li>• Write a compelling personal statement</li>
                      <li>• Request recommendations in advance</li>
                      <li>• Keep copies of all submitted materials</li>
                    </ul>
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
