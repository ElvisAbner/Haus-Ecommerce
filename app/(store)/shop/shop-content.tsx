"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { SlidersHorizontal, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ProductGrid } from "@/components/store/product-grid"
import { cn } from "@/lib/utils"
import type { Product, Category } from "@/lib/types"

interface ShopContentProps {
  initialProducts: Product[]
  categories: { id: Category; name: string; description: string }[]
  selectedCategory?: Category
}

const priceRanges = [
  { id: "0-250", label: "Under $250", min: 0, max: 250 },
  { id: "250-500", label: "$250 - $500", min: 250, max: 500 },
  { id: "500-1000", label: "$500 - $1,000", min: 500, max: 1000 },
  { id: "1000+", label: "$1,000+", min: 1000, max: Infinity },
]

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
]

// Extracted to module level — prevents remount on every parent render
interface FilterContentProps {
  isOnCategoryPage: boolean
  categories: { id: Category; name: string; description: string }[]
  categoryFromUrl: Category | null
  selectedCategories: Category[]
  selectedPriceRanges: string[]
  activeFilterCount: number
  toggleCategory: (id: Category) => void
  togglePriceRange: (id: string) => void
  clearFilters: () => void
}

function FilterContent({
  isOnCategoryPage,
  categories,
  categoryFromUrl,
  selectedCategories,
  selectedPriceRanges,
  activeFilterCount,
  toggleCategory,
  togglePriceRange,
  clearFilters,
}: FilterContentProps) {
  return (
    <div className="space-y-6">
      {/* Categories */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2 font-medium">
          Category
          <ChevronDown className="h-4 w-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2">
          <div className="space-y-3">
            {isOnCategoryPage ? (
              <>
                <Link
                  href="/shop"
                  className={cn(
                    "block text-sm transition-colors hover:text-foreground",
                    !categoryFromUrl ? "font-medium text-foreground" : "text-muted-foreground"
                  )}
                >
                  All Products
                </Link>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/shop/${category.id}`}
                    className={cn(
                      "block text-sm transition-colors hover:text-foreground",
                      categoryFromUrl === category.id
                        ? "font-medium text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {category.name}
                  </Link>
                ))}
              </>
            ) : (
              categories.map((category) => (
                <label
                  key={category.id}
                  className="flex cursor-pointer items-center gap-3"
                >
                  <Checkbox
                    checked={selectedCategories.includes(category.id)}
                    onCheckedChange={() => toggleCategory(category.id)}
                  />
                  <span className="text-sm">{category.name}</span>
                </label>
              ))
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Price Range */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2 font-medium">
          Price
          <ChevronDown className="h-4 w-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2">
          <div className="space-y-3">
            {priceRanges.map((range) => (
              <label
                key={range.id}
                className="flex cursor-pointer items-center gap-3"
              >
                <Checkbox
                  checked={selectedPriceRanges.includes(range.id)}
                  onCheckedChange={() => togglePriceRange(range.id)}
                />
                <span className="text-sm">{range.label}</span>
              </label>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {activeFilterCount > 0 && (
        <Button
          variant="outline"
          size="sm"
          onClick={clearFilters}
          className="w-full"
        >
          Clear All Filters
        </Button>
      )}
    </div>
  )
}

export function ShopContent({
  initialProducts,
  categories,
  selectedCategory,
}: ShopContentProps) {
  const pathname = usePathname()
  const isOnCategoryPage = pathname.startsWith("/shop/") && !pathname.includes("/collections/")

  // Derive category from URL — single source of truth for back/forward navigation
  const categoryFromUrl = useMemo(() => {
    const match = pathname.match(/^\/shop\/([^/]+)$/)
    return match ? match[1] as Category : null
  }, [pathname])

  const [selectedCategories, setSelectedCategories] = useState<Category[]>(
    selectedCategory ? [selectedCategory] : []
  )
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("featured")
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  // Sync state with URL on route changes — handles browser back/forward
  useEffect(() => {
    setSelectedCategories(categoryFromUrl ? [categoryFromUrl] : [])
  }, [categoryFromUrl])

  // Close mobile filters on route change
  useEffect(() => {
    setMobileFiltersOpen(false)
  }, [pathname])

  const filteredProducts = useMemo(() => {
    let filtered = [...initialProducts]

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) => selectedCategories.includes(p.category))
    }

    if (selectedPriceRanges.length > 0) {
      filtered = filtered.filter((p) =>
        selectedPriceRanges.some((rangeId) => {
          const range = priceRanges.find((r) => r.id === rangeId)
          if (!range) return false
          return p.price >= range.min && p.price < range.max
        })
      )
    }

    switch (sortBy) {
      case "newest":
        filtered.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        break
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "name-asc":
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
    }

    return filtered
  }, [initialProducts, selectedCategories, selectedPriceRanges, sortBy])

  const toggleCategory = (categoryId: Category) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((c) => c !== categoryId)
        : [...prev, categoryId]
    )
  }

  const togglePriceRange = (rangeId: string) => {
    setSelectedPriceRanges((prev) =>
      prev.includes(rangeId)
        ? prev.filter((r) => r !== rangeId)
        : [...prev, rangeId]
    )
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedPriceRanges([])
  }

  const activeFilterCount = selectedCategories.length + selectedPriceRanges.length

  const filterProps: FilterContentProps = {
    isOnCategoryPage,
    categories,
    categoryFromUrl,
    selectedCategories,
    selectedPriceRanges,
    activeFilterCount,
    toggleCategory,
    togglePriceRange,
    clearFilters,
  }

  return (
    <div className="lg:grid lg:grid-cols-4 lg:gap-8">
      {/* Desktop Filters */}
      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <h2 className="text-lg font-medium">Filters</h2>
          <div className="mt-4">
            <FilterContent {...filterProps} />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:col-span-3">
        {/* Toolbar */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {/* Mobile filter button */}
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden">
                  <SlidersHorizontal className="mr-2 h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="ml-2 rounded-full bg-foreground px-2 py-0.5 text-xs text-background">
                      {activeFilterCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterContent {...filterProps} />
                </div>
              </SheetContent>
            </Sheet>

            <p className="text-sm text-muted-foreground">
              {filteredProducts.length} products
            </p>
          </div>

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Active filters */}
        {activeFilterCount > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {selectedCategories.map((categoryId) => {
              const category = categories.find((c) => c.id === categoryId)
              return (
                <button
                  key={categoryId}
                  onClick={() => toggleCategory(categoryId)}
                  className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-sm"
                >
                  {category?.name}
                  <X className="h-3 w-3" />
                </button>
              )
            })}
            {selectedPriceRanges.map((rangeId) => {
              const range = priceRanges.find((r) => r.id === rangeId)
              return (
                <button
                  key={rangeId}
                  onClick={() => togglePriceRange(rangeId)}
                  className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-sm"
                >
                  {range?.label}
                  <X className="h-3 w-3" />
                </button>
              )
            })}
            <button
              onClick={clearFilters}
              className="text-sm text-muted-foreground underline hover:text-foreground"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Product grid */}
        <ProductGrid products={filteredProducts} />
      </div>
    </div>
  )
}
