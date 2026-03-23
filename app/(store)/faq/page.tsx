import { Metadata } from "next"
import Link from "next/link"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about HAUS orders, shipping, returns, and products.",
}

const faqSections = [
  {
    title: "Orders",
    questions: [
      {
        question: "How do I place an order?",
        answer: "Simply browse our collection, add items to your cart, and proceed to checkout. You can pay using all major credit cards, PayPal, or Apple Pay.",
      },
      {
        question: "Can I modify or cancel my order?",
        answer: "You can modify or cancel your order within 1 hour of placing it by contacting our customer service team. After that window, orders enter our fulfillment process and cannot be changed.",
      },
      {
        question: "How do I check my order status?",
        answer: "Visit our Track Order page and enter your order number. You'll receive email updates at each stage: order confirmed, shipped, out for delivery, and delivered.",
      },
      {
        question: "Do you offer gift wrapping?",
        answer: "Yes! Select the gift wrap option at checkout for an additional $5. Your items will arrive beautifully wrapped with a personalized message card.",
      },
    ],
  },
  {
    title: "Shipping",
    questions: [
      {
        question: "What are your shipping options?",
        answer: "We offer Standard (5-7 business days, free over $150), Express (2-3 business days, $15), and Next Day delivery ($25). Shipping times may vary for oversized furniture items.",
      },
      {
        question: "Do you ship internationally?",
        answer: "Currently, we ship to the United States, Canada, and select European countries. International shipping rates are calculated at checkout based on destination and package weight.",
      },
      {
        question: "How do I track my shipment?",
        answer: "Once your order ships, you'll receive an email with a tracking number. You can also track your order on our Track Order page or through the carrier's website directly.",
      },
      {
        question: "What about large furniture delivery?",
        answer: "Oversized furniture items are delivered via white-glove service. Our delivery team will bring items inside, place them in your room of choice, and remove all packaging.",
      },
    ],
  },
  {
    title: "Returns & Exchanges",
    questions: [
      {
        question: "What is your return policy?",
        answer: "We offer a 30-day return policy for most items. Products must be unused, in original packaging, and include all accessories. Some exclusions apply—see our Returns page for details.",
      },
      {
        question: "How do I start a return?",
        answer: "Visit our Returns page and enter your order number and email. You'll receive a prepaid shipping label within 24 hours. Simply pack your items and drop off at any UPS location.",
      },
      {
        question: "When will I receive my refund?",
        answer: "Refunds are processed within 5-7 business days of receiving your return. The refund will appear on your original payment method within 1-2 billing cycles.",
      },
      {
        question: "Can I exchange an item?",
        answer: "Yes! Indicate that you'd like an exchange when initiating your return. If the new item costs more, you'll pay the difference. If it costs less, we'll refund you.",
      },
    ],
  },
  {
    title: "Products",
    questions: [
      {
        question: "Are your products sustainably sourced?",
        answer: "We're committed to sustainability. Many of our products are made from recycled or responsibly-sourced materials. Look for the 'Sustainable' badge on product pages.",
      },
      {
        question: "How do I care for my furniture?",
        answer: "Care instructions vary by material. You'll find specific guidance on each product page under 'Care Instructions.' Generally, dust regularly and avoid direct sunlight.",
      },
      {
        question: "Do you offer assembly services?",
        answer: "Many of our furniture items come fully assembled or require minimal setup. For larger pieces, white-glove delivery includes assembly at no extra charge.",
      },
      {
        question: "What if an item arrives damaged?",
        answer: "Contact us immediately with photos of the damage. We'll arrange a replacement or refund at no cost to you. Don't discard the packaging until the issue is resolved.",
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Find answers to common questions about orders, shipping, returns, and more.
        </p>
      </div>

      {/* FAQ Sections */}
      <div className="mt-12 space-y-12">
        {faqSections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-semibold tracking-tight">
              {section.title}
            </h2>
            <Accordion type="single" collapsible className="mt-4">
              {section.questions.map((faq, index) => (
                <AccordionItem key={index} value={`${section.title}-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        ))}
      </div>

      {/* Contact CTA */}
      <section className="mt-16 rounded-lg border bg-muted/30 p-8 text-center">
        <h2 className="text-xl font-semibold">Still have questions?</h2>
        <p className="mt-2 text-muted-foreground">
          Our customer service team is here to help.
        </p>
        <Button asChild className="mt-4">
          <Link href="/contact">Contact Us</Link>
        </Button>
      </section>
    </div>
  )
}
