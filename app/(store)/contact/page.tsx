import { Metadata } from "next"
import { Mail, MapPin, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with our team.",
}

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    details: "hello@haus.com",
    description: "We'll respond within 24 hours",
  },
  {
    icon: Phone,
    title: "Phone",
    details: "+1 (555) 123-4567",
    description: "Mon-Fri 9am-6pm EST",
  },
  {
    icon: MapPin,
    title: "Showroom",
    details: "123 Design District",
    description: "New York, NY 10001",
  },
  {
    icon: Clock,
    title: "Hours",
    details: "Mon-Sat: 10am-7pm",
    description: "Sun: 12pm-5pm",
  },
]

const faqs = [
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy for all unused items in their original packaging. Contact us to initiate a return.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Yes, we ship to most countries worldwide. Shipping rates and delivery times vary by location.",
  },
  {
    question: "How do I track my order?",
    answer:
      "Once your order ships, you'll receive a confirmation email with tracking information.",
  },
  {
    question: "Do you offer design consultations?",
    answer:
      "Yes! Our design team offers complimentary consultations for orders over $2,500.",
  },
]

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          Get in Touch
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Have a question or need assistance? We're here to help.
        </p>
      </div>

      {/* Contact info */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {contactInfo.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className="rounded-lg border bg-card p-6 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-medium">{item.title}</h3>
              <p className="mt-1 font-semibold">{item.details}</p>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          )
        })}
      </div>

      {/* Contact form and FAQ */}
      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        {/* Form */}
        <div>
          <h2 className="text-2xl font-semibold">Send Us a Message</h2>
          <p className="mt-2 text-muted-foreground">
            Fill out the form below and we'll get back to you as soon as
            possible.
          </p>

          <form className="mt-8 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" className="mt-1.5" />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" className="mt-1.5" />
            </div>

            <div>
              <Label htmlFor="subject">Subject</Label>
              <Select>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select a topic" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Inquiry</SelectItem>
                  <SelectItem value="order">Order Question</SelectItem>
                  <SelectItem value="return">Returns & Exchanges</SelectItem>
                  <SelectItem value="product">Product Question</SelectItem>
                  <SelectItem value="wholesale">Wholesale Inquiry</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="orderNumber">Order Number (if applicable)</Label>
              <Input
                id="orderNumber"
                placeholder="HAUS-XXXXX"
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                rows={5}
                placeholder="How can we help you?"
                className="mt-1.5 resize-none"
              />
            </div>

            <Button type="submit" size="lg" className="w-full sm:w-auto">
              Send Message
            </Button>
          </form>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-2xl font-semibold">Frequently Asked Questions</h2>
          <p className="mt-2 text-muted-foreground">
            Quick answers to common questions
          </p>

          <div className="mt-8 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-medium">{faq.question}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="mt-8">
            <h3 className="font-medium">Visit Our Showroom</h3>
            <div className="mt-4 aspect-video overflow-hidden rounded-lg bg-muted">
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <MapPin className="mr-2 h-5 w-5" />
                123 Design District, New York, NY 10001
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
