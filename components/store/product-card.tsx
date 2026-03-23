"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatPrice } from "@/lib/data"
import { getStockStatus, type Product } from "@/lib/types"
import { useWishlist } from "@/lib/wishlist-store"
import { Badge } from "@/components/ui/badge"

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useWishlist()
  const isWishlisted = isInWishlist(product.id)
  
  const stockStatus = getStockStatus(product.inventory)
  const isOnSale = product.compareAtPrice && product.compareAtPrice > product.price
  const discountPercent = isOnSale
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0

  return (
    <div className={cn("group relative", className)}>
      <Link href={`/product/${product.slug}`} className="block">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
          <Image
            src={product.images[0]?.url || ""}
            alt={product.images[0]?.alt || product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-2">
            {isOnSale && (
              <Badge variant="secondary" className="bg-foreground text-background">
                -{discountPercent}%
              </Badge>
            )}
            {stockStatus === "low-stock" && (
              <Badge variant="secondary" className="bg-amber-500 text-white">
                Low Stock
              </Badge>
            )}
            {stockStatus === "out-of-stock" && (
              <Badge variant="secondary" className="bg-destructive text-destructive-foreground">
                Sold Out
              </Badge>
            )}
          </div>

          {/* Wishlist button */}
          <button
            className={cn(
              "absolute right-3 top-3 rounded-full bg-background/80 p-2 backdrop-blur-sm transition-all duration-200 hover:scale-110",
              isWishlisted ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            )}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggleWishlist(product.id)
            }}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart 
              className={cn(
                "h-4 w-4 transition-colors duration-200",
                isWishlisted && "fill-red-500 text-red-500"
              )} 
            />
          </button>

          {/* Quick add overlay */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-background/95 p-3 backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0">
            <p className="text-center text-sm font-medium">Quick View</p>
          </div>
        </div>

        {/* Info */}
        <div className="mt-4 space-y-1">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            {product.category}
          </p>
          <h3 className="font-medium leading-tight">{product.name}</h3>
          <div className="flex items-center gap-2">
            <p className="font-medium">{formatPrice(product.price)}</p>
            {isOnSale && (
              <p className="text-sm text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice!)}
              </p>
            )}
          </div>
        </div>
      </Link>
    </div>
  )
}
