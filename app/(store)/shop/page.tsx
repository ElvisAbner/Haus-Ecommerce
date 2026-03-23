import { Metadata } from "next"
import { ShopContent } from "./shop-content"
import { products, categories } from "@/lib/data"

export const metadata: Metadata = {
  title: "Shop All",
  description: "Explore our full collection of premium home goods and lifestyle products.",
}

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          All Products
        </h1>
        <p className="mt-2 text-muted-foreground">
          Discover our complete collection of curated home goods
        </p>
      </div>

      <ShopContent
        key="all-products"
        initialProducts={products.filter((p) => p.status === "active")}
        categories={categories}
      />
    </div>
  )
}
