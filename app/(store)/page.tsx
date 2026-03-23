import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductGrid } from "@/components/store/product-grid"
import { getFeaturedProducts, getNewArrivals, categories, collections } from "@/lib/data"

export default function HomePage() {
  const featuredProducts = getFeaturedProducts()
  const newArrivals = getNewArrivals().slice(0, 4)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full">
        <Image
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80"
          alt="Modern living room with designer furniture"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="text-sm font-medium uppercase tracking-widest text-white/80">
                New Season
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
                Curated Living for Modern Spaces
              </h1>
              <p className="mt-6 text-lg text-white/80 leading-relaxed">
                Discover our collection of thoughtfully designed home goods that blend
                timeless elegance with contemporary style.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-white text-foreground hover:bg-white/90">
                  <Link href="/shop">Shop Collection</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white/80 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20">
                  <Link href="/about">Our Story</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Shop by Category
              </h2>
              <p className="mt-2 text-muted-foreground">
                Explore our curated collections
              </p>
            </div>
            <Button variant="ghost" asChild className="hidden sm:flex">
              <Link href="/shop">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/shop/${category.id}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-muted"
              >
                <Image
                  src={
                    category.id === "outdoor"
                      ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Capture-lounge_hive-hanging-chair-1-M0YTIMK8zqCi6QDglr27zHD2mG3fXf.jpg"
                      : `https://images.unsplash.com/photo-${
                          category.id === "furniture"
                            ? "1555041469-a586c61ea9bc"
                            : category.id === "lighting"
                              ? "1507473885765-e6ed057f782c"
                              : category.id === "decor"
                                ? "1578500494198-246f612d3b3d"
                                : "1610701596007-11502861dcfa"
                        }?w=600&q=80`
                  }
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-medium text-white">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="border-y bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Featured
              </h2>
              <p className="mt-2 text-muted-foreground">
                Our most coveted pieces
              </p>
            </div>
            <Button variant="ghost" asChild className="hidden sm:flex">
              <Link href="/shop/collections/best-sellers">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-8">
            <ProductGrid products={featuredProducts} />
          </div>
        </div>
      </section>

      {/* Collections Banner */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {collections.slice(0, 2).map((collection) => (
              <Link
                key={collection.id}
                href={`/shop/collections/${collection.slug}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-muted"
              >
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                  <h3 className="text-xl font-semibold text-white sm:text-2xl">
                    {collection.name}
                  </h3>
                  <p className="mt-2 text-white/80">{collection.description}</p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-white">
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="border-t bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                New Arrivals
              </h2>
              <p className="mt-2 text-muted-foreground">
                Just landed this month
              </p>
            </div>
            <Button variant="ghost" asChild className="hidden sm:flex">
              <Link href="/shop/collections/new-arrivals">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-8">
            <ProductGrid products={newArrivals} />
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-muted lg:aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80"
                alt="Craftsman working on furniture"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:py-8">
              <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
                Our Philosophy
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
                Thoughtful Design for Everyday Living
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                At HAUS, we believe that great design should be accessible. Every piece
                in our collection is carefully curated for its quality, craftsmanship,
                and timeless appeal. We work directly with artisans and manufacturers
                who share our commitment to sustainable practices.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our mission is simple: to help you create spaces that inspire calm,
                creativity, and connection.
              </p>
              <Button asChild className="mt-8">
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="border-t py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="mt-4 text-sm font-medium">Free Shipping</h3>
              <p className="mt-1 text-sm text-muted-foreground">On orders over $150</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="mt-4 text-sm font-medium">Easy Returns</h3>
              <p className="mt-1 text-sm text-muted-foreground">30-day return policy</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mt-4 text-sm font-medium">Secure Payment</h3>
              <p className="mt-1 text-sm text-muted-foreground">SSL encrypted checkout</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="mt-4 text-sm font-medium">Expert Support</h3>
              <p className="mt-1 text-sm text-muted-foreground">Monday - Friday</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
