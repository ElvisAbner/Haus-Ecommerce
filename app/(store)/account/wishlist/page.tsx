"use client"

import Link from "next/link"
import { ChevronRight, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductGrid } from "@/components/store/product-grid"
import { products } from "@/lib/data"
import { useWishlist } from "@/lib/wishlist-store"

export default function WishlistPage() {
  const { wishlist } = useWishlist()
  
  // Filter products to show only wishlisted items
  const wishlistItems = products.filter((product) => wishlist.includes(product.id))

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/account" className="hover:text-foreground">
          Account
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Wishlist</span>
      </nav>

      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        My Wishlist
      </h1>
      <p className="mt-2 text-muted-foreground">
        {wishlistItems.length > 0 
          ? `${wishlistItems.length} item${wishlistItems.length === 1 ? "" : "s"} saved`
          : "Items you've saved for later"
        }
      </p>

      {wishlistItems.length === 0 ? (
        <div className="mt-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Heart className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="mt-4 text-lg font-semibold">Your wishlist is empty</h2>
          <p className="mt-2 text-muted-foreground">
            Save items you love by clicking the heart icon on any product
          </p>
          <Button asChild className="mt-6">
            <Link href="/shop">Explore Products</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8">
          <ProductGrid products={wishlistItems} />
        </div>
      )}
    </div>
  )
}
