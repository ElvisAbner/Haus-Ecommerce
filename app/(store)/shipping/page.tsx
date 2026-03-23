import { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Truck, Clock, Globe, Package } from "lucide-react"

export const metadata: Metadata = {
  title: "Shipping",
  description: "HAUS shipping information. Delivery options, times, and regions served.",
}

const shippingMethods = [
  {
    name: "Standard Shipping",
    time: "5-7 business days",
    price: "Free over $150",
    description: "Our most economical option. Perfect for non-urgent orders.",
    icon: Package,
  },
  {
    name: "Express Shipping",
    time: "2-3 business days",
    price: "$15",
    description: "Need it faster? Get your items in just a few days.",
    icon: Truck,
  },
  {
    name: "Next Day Delivery",
    time: "1 business day",
    price: "$25",
    description: "Order by 2 PM local time for delivery tomorrow.",
    icon: Clock,
  },
  {
    name: "White Glove Service",
    time: "7-14 business days",
    price: "Varies",
    description: "For furniture. Includes delivery, placement, and assembly.",
    icon: Globe,
  },
]

const regions = [
  {
    name: "United States",
    details: "All 50 states. Hawaii and Alaska may have extended delivery times.",
    available: true,
  },
  {
    name: "Canada",
    details: "All provinces. Duties and taxes may apply at delivery.",
    available: true,
  },
  {
    name: "United Kingdom",
    details: "England, Scotland, Wales, and Northern Ireland.",
    available: true,
  },
  {
    name: "European Union",
    details: "Germany, France, Italy, Spain, Netherlands, and more.",
    available: true,
  },
  {
    name: "Australia",
    details: "Coming soon. Join our waitlist for updates.",
    available: false,
  },
]

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Shipping Information
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          We offer multiple shipping options to get your items to you safely and on time.
        </p>
      </div>

      {/* Shipping Methods */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Shipping Methods</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {shippingMethods.map((method) => (
            <Card key={method.name}>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                    <method.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{method.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{method.time}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{method.description}</p>
                <p className="mt-2 font-semibold">{method.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Regions */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Regions We Serve</h2>
        <div className="mt-6 space-y-4">
          {regions.map((region) => (
            <div
              key={region.name}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <div>
                <p className="font-medium">{region.name}</p>
                <p className="text-sm text-muted-foreground">{region.details}</p>
              </div>
              {region.available ? (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                  Available
                </span>
              ) : (
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                  Coming Soon
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Important Notes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Important Notes</h2>
        <div className="mt-6 space-y-4 text-muted-foreground">
          <div className="rounded-lg border p-4">
            <p className="font-medium text-foreground">Processing Time</p>
            <p className="mt-1 text-sm">
              Orders typically ship within 1-2 business days. Custom or made-to-order
              items may require additional time.
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="font-medium text-foreground">Tracking Your Order</p>
            <p className="mt-1 text-sm">
              You'll receive tracking information via email once your order ships.
              Track your package anytime on our Track Order page.
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="font-medium text-foreground">Signature Required</p>
            <p className="mt-1 text-sm">
              Orders over $500 require a signature at delivery to ensure secure receipt
              of your items.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-12 rounded-lg border bg-muted/30 p-8 text-center">
        <h2 className="text-xl font-semibold">Have questions about shipping?</h2>
        <p className="mt-2 text-muted-foreground">
          Check our FAQ or contact our support team for assistance.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button asChild variant="outline">
            <Link href="/faq">View FAQ</Link>
          </Button>
          <Button asChild>
            <Link href="/contact">Contact Support</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
