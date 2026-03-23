import { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Returns",
  description: "HAUS return policy. Easy returns within 30 days of purchase.",
}

const returnSteps = [
  {
    step: 1,
    title: "Start Your Return",
    description: "Visit our Track Order page and enter your order details. Select the items you'd like to return.",
  },
  {
    step: 2,
    title: "Print Your Label",
    description: "We'll email you a prepaid shipping label within 24 hours. Print it and attach it to your package.",
  },
  {
    step: 3,
    title: "Ship It Back",
    description: "Drop off your package at any UPS location. You can also schedule a free home pickup.",
  },
  {
    step: 4,
    title: "Get Your Refund",
    description: "Once we receive your return, we'll process your refund within 5-7 business days.",
  },
]

const eligibleItems = [
  "Unused items in original packaging",
  "Items with all tags attached",
  "Accessories and parts included",
  "Products purchased within 30 days",
]

const ineligibleItems = [
  "Custom or made-to-order items",
  "Items marked 'Final Sale'",
  "Used or damaged products",
  "Items without original packaging",
  "Gift cards",
]

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Returns & Exchanges
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Not completely satisfied? We offer hassle-free returns within 30 days.
        </p>
      </div>

      {/* Return Policy Highlights */}
      <section className="mt-12">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="text-center">
            <CardContent className="pt-6">
              <p className="text-3xl font-bold">30</p>
              <p className="text-sm text-muted-foreground">Days to return</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <p className="text-3xl font-bold">Free</p>
              <p className="text-sm text-muted-foreground">Return shipping</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <p className="text-3xl font-bold">5-7</p>
              <p className="text-sm text-muted-foreground">Days for refund</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">How Returns Work</h2>
        <div className="mt-6 space-y-4">
          {returnSteps.map((item, index) => (
            <div key={item.step} className="flex gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background">
                {item.step}
              </div>
              <div className="flex-1 pb-4">
                <p className="font-medium">{item.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
                {index < returnSteps.length - 1 && (
                  <ArrowRight className="mt-4 h-4 w-4 rotate-90 text-muted-foreground" />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Eligibility */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Return Eligibility</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base text-green-700">
                <CheckCircle2 className="h-5 w-5" />
                Eligible for Return
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {eligibleItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base text-red-700">
                <XCircle className="h-5 w-5" />
                Not Eligible
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {ineligibleItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Exchanges */}
      <section className="mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Exchanges</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Want a different size, color, or product? We make exchanges easy.
              Simply indicate your preference when starting your return.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                If your exchange costs more, you'll pay the difference.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                If it costs less, we'll refund the balance.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                Exchange items ship once we receive your return.
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Start Return CTA */}
      <section className="mt-12 rounded-lg border bg-muted/30 p-8 text-center">
        <h2 className="text-xl font-semibold">Ready to start a return?</h2>
        <p className="mt-2 text-muted-foreground">
          Enter your order number to begin the process.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link href="/track-order">Start Return</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">Need Help?</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
