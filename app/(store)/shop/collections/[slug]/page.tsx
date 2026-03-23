import { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import { ProductGrid } from "@/components/store/product-grid"
import {
  collections,
  getNewArrivals,
  getSaleProducts,
  getFeaturedProducts,
  products,
} from "@/lib/data"

interface CollectionPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params
  const collection = collections.find((c) => c.slug === slug)

  if (!collection) {
    return { title: "Collection Not Found" }
  }

  return {
    title: collection.name,
    description: collection.description,
  }
}

export async function generateStaticParams() {
  return collections.map((collection) => ({
    slug: collection.slug,
  }))
}

function getCollectionProducts(slug: string) {
  switch (slug) {
    case "new-arrivals":
      return getNewArrivals()
    case "best-sellers":
      return getFeaturedProducts()
    case "sale":
      return getSaleProducts()
    default:
      return []
  }
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params
  const collection = collections.find((c) => c.slug === slug)

  if (!collection) {
    notFound()
  }

  const collectionProducts = getCollectionProducts(slug)

  return (
    <div>
      {/* Collection Header */}
      <div className="relative h-64 bg-muted sm:h-80 lg:h-96">
        <Image
          src={collection.image}
          alt={collection.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8 lg:pb-12">
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {collection.name}
            </h1>
            <p className="mt-2 max-w-xl text-lg text-white/80">
              {collection.description}
            </p>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {collectionProducts.length} products
          </p>
        </div>

        <ProductGrid products={collectionProducts} />
      </div>
    </div>
  )
}
