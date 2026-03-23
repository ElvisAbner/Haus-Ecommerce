import { Metadata } from "next"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail } from "lucide-react"

export const metadata: Metadata = {
  title: "Press",
  description: "HAUS in the news. Press coverage, brand assets, and media inquiries.",
}

const pressMentions = [
  {
    publication: "Architectural Digest",
    logo: "AD",
    quote: "HAUS has redefined what accessible luxury means in the home goods space. Their curation is impeccable.",
    date: "December 2024",
  },
  {
    publication: "Elle Decor",
    logo: "ED",
    quote: "For design-conscious shoppers who refuse to compromise on quality, HAUS is the destination.",
    date: "November 2024",
  },
  {
    publication: "Dwell",
    logo: "DW",
    quote: "The HAUS approach to modern living feels both fresh and timeless—a rare combination in today's market.",
    date: "October 2024",
  },
  {
    publication: "House Beautiful",
    logo: "HB",
    quote: "With HAUS, every piece tells a story. Their commitment to craftsmanship is evident in every detail.",
    date: "September 2024",
  },
]

const features = [
  {
    title: "The Future of Home Retail",
    publication: "Fast Company",
    description: "How HAUS is changing the way we shop for home goods through thoughtful curation and digital innovation.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80",
  },
  {
    title: "Meet the Founders",
    publication: "Forbes",
    description: "Sarah Chen and the team behind HAUS share their vision for making premium design accessible to all.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  },
  {
    title: "Sustainable Luxury",
    publication: "Vogue Living",
    description: "Inside HAUS's commitment to ethical sourcing and sustainable production practices.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80",
  },
]

export default function PressPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          Press & Media
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          HAUS in the news. For press inquiries, please contact our media team.
        </p>
      </div>

      {/* Press Quotes */}
      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">What They're Saying</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {pressMentions.map((mention) => (
            <Card key={mention.publication}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-sm font-bold text-background">
                    {mention.logo}
                  </div>
                  <div>
                    <p className="font-semibold">{mention.publication}</p>
                    <p className="text-sm text-muted-foreground">{mention.date}</p>
                  </div>
                </div>
                <blockquote className="mt-4 text-muted-foreground italic">
                  "{mention.quote}"
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Stories */}
      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Featured Coverage</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <p className="text-sm font-medium text-muted-foreground">
                  {feature.publication}
                </p>
                <h3 className="mt-1 font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Brand Assets */}
      <section className="mt-16 rounded-lg border bg-muted/30 p-8">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
          <div className="flex-1">
            <h2 className="text-xl font-semibold">Brand Assets</h2>
            <p className="mt-2 text-muted-foreground">
              Download our official logos, brand guidelines, and high-resolution
              images for editorial use.
            </p>
          </div>
          <Button variant="outline">Download Press Kit</Button>
        </div>
      </section>

      {/* Media Contact */}
      <section className="mt-16 text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <Mail className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-semibold">Media Inquiries</h2>
        <p className="mt-2 text-muted-foreground">
          For press inquiries, interviews, or media requests, please contact:
        </p>
        <p className="mt-2 font-medium">press@haus.com</p>
      </section>
    </div>
  )
}
