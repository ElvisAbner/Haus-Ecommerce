import { Metadata } from "next"
import { searchProducts, categories } from "@/lib/data"
import { ShopContent } from "../shop/shop-content"

interface SearchPageProps {
  searchParams: Promise<{
    q?: string
  }>
}

export async function generateMetadata({
  searchParams,
}: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams
  return {
    title: q ? `Search: ${q}` : "Search",
    description: "Search our collection of premium home goods.",
  }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams
  const query = q || ""
  const results = query ? searchProducts(query) : []

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {query ? `Search: "${query}"` : "Search"}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {query
            ? `${results.length} ${results.length === 1 ? "result" : "results"} found`
            : "Enter a search term to find products"}
        </p>
      </div>

      {query ? (
        <ShopContent key={query} initialProducts={results} categories={categories} />
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="rounded-full bg-muted p-6">
            <svg
              className="h-12 w-12 text-muted-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <p className="mt-4 font-medium">Start searching</p>
          <p className="text-sm text-muted-foreground">
            Type in the search box to find products
          </p>
        </div>
      )}
    </div>
  )
}
