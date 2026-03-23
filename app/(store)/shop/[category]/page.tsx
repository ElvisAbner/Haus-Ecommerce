import { Metadata } from "next"
import { notFound } from "next/navigation"
import { ShopContent } from "../shop-content"
import { products, categories, getProductsByCategory } from "@/lib/data"
import type { Category } from "@/lib/types"

interface CategoryPageProps {
  params: Promise<{
    category: string
  }>
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params
  const categoryData = categories.find((c) => c.id === category)

  if (!categoryData) {
    return { title: "Category Not Found" }
  }

  return {
    title: categoryData.name,
    description: categoryData.description,
  }
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    category: category.id,
  }))
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params
  const categoryData = categories.find((c) => c.id === category)

  if (!categoryData) {
    notFound()
  }

  const categoryProducts = getProductsByCategory(category as Category)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {categoryData.name}
        </h1>
        <p className="mt-2 text-muted-foreground">{categoryData.description}</p>
      </div>

      <ShopContent
        key={category}
        initialProducts={categoryProducts}
        categories={categories}
        selectedCategory={category as Category}
      />
    </div>
  )
}
