"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Search, MessageCircle } from "lucide-react"
import { useState } from "react"

const faqData = [
  {
    category: "General",
    questions: [
      {
        question: "What is Edubin?",
        answer:
          "Edubin is a comprehensive Learning Management System (LMS) that provides online education courses, resources, and tools for students and educators worldwide.",
      },
      {
        question: "How do I create an account?",
        answer:
          "You can create an account by clicking the 'Apply Now' button on our homepage or visiting our application page. Fill out the required information and submit your application.",
      },
      {
        question: "Is Edubin free to use?",
        answer:
          "We offer both free and premium courses. Many of our basic courses are available at no cost, while specialized and advanced courses may require payment.",
      },
      {
        question: "What devices can I use to access Edubin?",
        answer:
          "Edubin is accessible on all devices including desktop computers, laptops, tablets, and smartphones through any modern web browser.",
      },
    ],
  },
  {
    category: "Courses",
    questions: [
      {
        question: "How do I enroll in a course?",
        answer:
          "Browse our course catalog, select the course you're interested in, and click 'Enroll Now'. For paid courses, you'll need to complete the payment process.",
      },
      {
        question: "Can I access courses offline?",
        answer:
          "Currently, our courses require an internet connection. However, you can download course materials and resources for offline study.",
      },
      {
        question: "What happens if I don't complete a course?",
        answer:
          "You can continue your course at any time. Your progress is automatically saved, and you can pick up where you left off.",
      },
      {
        question: "Do I get a certificate upon completion?",
        answer:
          "Yes, you'll receive a digital certificate upon successful completion of any course, which you can download and share on professional networks.",
      },
    ],
  },
  {
    category: "Technical Support",
    questions: [
      {
        question: "I'm having trouble logging in. What should I do?",
        answer:
          "First, ensure you're using the correct email and password. If you've forgotten your password, use the 'Forgot Password' link. If issues persist, contact our support team.",
      },
      {
        question: "The video won't play. How can I fix this?",
        answer:
          "Try refreshing the page, clearing your browser cache, or switching to a different browser. Ensure you have a stable internet connection.",
      },
      {
        question: "How do I update my profile information?",
        answer:
          "Log into your account, go to your profile settings, and update your information. Don't forget to save your changes.",
      },
      {
        question: "Can I change my email address?",
        answer:
          "Yes, you can update your email address in your profile settings. You'll need to verify the new email address before the change takes effect.",
      },
    ],
  },
  {
    category: "Payments & Billing",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for institutional payments.",
      },
      {
        question: "Can I get a refund?",
        answer:
          "Yes, we offer a 30-day money-back guarantee for all paid courses. Contact our support team to process your refund request.",
      },
      {
        question: "Do you offer student discounts?",
        answer:
          "Yes, we provide special discounts for students, educators, and bulk institutional purchases. Contact us for more information about available discounts.",
      },
      {
        question: "How do I download my invoice?",
        answer:
          "You can download your invoices from your account dashboard under the 'Billing' section. All your purchase history and invoices are stored there.",
      },
    ],
  },
]

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredFAQs, setFilteredFAQs] = useState(faqData)

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    if (!term) {
      setFilteredFAQs(faqData)
      return
    }

    const filtered = faqData
      .map((category) => ({
        ...category,
        questions: category.questions.filter(
          (q) =>
            q.question.toLowerCase().includes(term.toLowerCase()) ||
            q.answer.toLowerCase().includes(term.toLowerCase()),
        ),
      }))
      .filter((category) => category.questions.length > 0)

    setFilteredFAQs(filtered)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <nav className="text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/docs" className="hover:text-white">
                Docs
              </Link>
              <span className="mx-2">/</span>
              <span>FAQ</span>
            </nav>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Search */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search frequently asked questions..."
                className="pl-10 py-3"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>
          </div>

          {/* FAQ Categories */}
          <div className="max-w-4xl mx-auto">
            {filteredFAQs.map((category, categoryIndex) => (
              <div key={categoryIndex} className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{category.category}</h2>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((faq, index) => (
                    <AccordionItem key={index} value={`${categoryIndex}-${index}`}>
                      <AccordionTrigger className="text-left hover:no-underline">
                        <span className="font-medium">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}

            {filteredFAQs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">No questions found matching your search.</p>
                <Button onClick={() => handleSearch("")} variant="outline">
                  Clear Search
                </Button>
              </div>
            )}
          </div>

          {/* Contact CTA */}
          <Card className="max-w-2xl mx-auto mt-16">
            <CardContent className="p-8 text-center">
              <MessageCircle className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Can't find what you're looking for?</h3>
              <p className="text-gray-600 mb-6">Our support team is here to help you with any questions or concerns.</p>
              <Link href="/contact">
                <Button className="bg-orange-500 hover:bg-orange-600">Reach out to us</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
