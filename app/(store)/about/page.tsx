import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About",
  description: "Learn about HAUS and our commitment to curated living.",
}

const values = [
  {
    title: "Quality First",
    description:
      "Every piece in our collection is carefully vetted for craftsmanship, materials, and durability.",
  },
  {
    title: "Thoughtful Design",
    description:
      "We believe great design is timeless. Our products blend form and function seamlessly.",
  },
  {
    title: "Sustainability",
    description:
      "We partner with artisans and manufacturers committed to ethical and sustainable practices.",
  },
  {
    title: "Accessible Luxury",
    description:
      "Premium quality shouldn't be exclusive. We make exceptional design accessible to all.",
  },
]

const team = [
  {
    name: "Sarah Chen",
    role: "Founder & Creative Director",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    name: "Michael Torres",
    role: "Head of Product",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    name: "Emma Johnson",
    role: "Design Lead",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px]">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
          alt="Modern interior space"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
                Our Story
              </h1>
              <p className="mt-6 text-lg text-white/90 leading-relaxed">
                Founded in 2020, HAUS was born from a simple belief: that
                beautiful, well-made objects can transform the way we live.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
                Curating Spaces That Inspire
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  At HAUS, we're more than just a home goods retailer. We're
                  curators of a lifestyle that values quality, craftsmanship,
                  and the simple pleasure of living with beautiful things.
                </p>
                <p>
                  Our team travels the world to discover exceptional artisans
                  and emerging designers who share our vision. From a family-run
                  ceramics studio in Portugal to a cutting-edge lighting
                  workshop in Denmark, every piece in our collection has a
                  story.
                </p>
                <p>
                  We believe your home should be a sanctuary—a place that
                  reflects your values and brings you joy every day. That's why
                  we're obsessed with finding products that aren't just
                  beautiful, but built to last.
                </p>
              </div>
              <Button asChild className="mt-8">
                <Link href="/shop">Explore Our Collection</Link>
              </Button>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
              <Image
                src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80"
                alt="Artisan at work"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y bg-muted/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Our Values
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-lg font-semibold text-background">
                  {index + 1}
                </div>
                <h3 className="mt-4 font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Meet Our Team
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              The passionate people behind HAUS
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full bg-muted">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-6 font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground py-16 text-background lg:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Join the HAUS Community
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-background/80">
            Subscribe to our newsletter for exclusive access to new arrivals,
            design inspiration, and special offers.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild variant="secondary" size="lg">
              <Link href="/shop">Shop Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-background/50 bg-background/10 text-background backdrop-blur-sm hover:bg-background/20">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
