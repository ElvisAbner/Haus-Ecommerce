"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Heart, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-store"
import { formatPrice } from "@/lib/data"
import { getStockStatus, getStockMessage, type Product, type Variant } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(
    product.variants[0] || null
  )
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const isWishlisted = isInWishlist(product.id)

  const currentInventory = selectedVariant?.inventory ?? product.inventory
  const stockStatus = getStockStatus(currentInventory)
  const stockMessage = getStockMessage(currentInventory)
  const currentPrice = selectedVariant?.price ?? product.price
  const compareAtPrice = selectedVariant?.compareAtPrice ?? product.compareAtPrice
  const isOnSale = compareAtPrice && compareAtPrice > currentPrice

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity)
    setQuantity(1)
  }

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, Math.min(prev + delta, currentInventory)))
  }

  // Get unique option types
  const firstVariantOptions = product.variants[0]?.options
  const optionTypes = firstVariantOptions
    ? Object.keys(firstVariantOptions).filter(
        (key) => firstVariantOptions[key as keyof typeof firstVariantOptions]
      )
    : []

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/shop" className="hover:text-foreground">
          Shop
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link
          href={`/shop/${product.category}`}
          className="capitalize hover:text-foreground"
        >
          {product.category}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="lg:grid lg:grid-cols-2 lg:gap-12">
        {/* Images */}
        <div className="space-y-4">
          {/* Main image */}
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
            <Image
              src={product.images[selectedImageIndex]?.url || ""}
              alt={product.images[selectedImageIndex]?.alt || product.name}
              fill
              className="object-cover"
              priority
            />
            {isOnSale && (
              <Badge className="absolute left-4 top-4 bg-foreground text-background">
                Sale
              </Badge>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {product.images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImageIndex(index)}
                  className={cn(
                    "relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted transition-all",
                    selectedImageIndex === index
                      ? "ring-2 ring-foreground ring-offset-2"
                      : "opacity-70 hover:opacity-100"
                  )}
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div className="mt-8 lg:mt-0">
          <div className="lg:sticky lg:top-24">
            {/* Category */}
            <p className="text-sm uppercase tracking-wider text-muted-foreground">
              {product.category}
            </p>

            {/* Title */}
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-4 flex items-center gap-4">
              <p className="text-2xl font-semibold">{formatPrice(currentPrice)}</p>
              {isOnSale && (
                <p className="text-lg text-muted-foreground line-through">
                  {formatPrice(compareAtPrice!)}
                </p>
              )}
            </div>

            {/* Stock status */}
            <div className="mt-4">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 text-sm font-medium",
                  stockStatus === "in-stock" && "text-green-600",
                  stockStatus === "low-stock" && "text-amber-600",
                  stockStatus === "out-of-stock" && "text-red-600"
                )}
              >
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    stockStatus === "in-stock" && "bg-green-600",
                    stockStatus === "low-stock" && "bg-amber-600",
                    stockStatus === "out-of-stock" && "bg-red-600"
                  )}
                />
                {stockMessage}
              </span>
            </div>

            {/* Description */}
            <p className="mt-6 text-muted-foreground leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Variants */}
            {product.variants.length > 0 && (
              <div className="mt-8 space-y-6">
                {optionTypes.map((optionType) => {
                  const options = [
                    ...new Set(
                      product.variants.map(
                        (v) => v.options[optionType as keyof typeof v.options]
                      )
                    ),
                  ].filter(Boolean)

                  return (
                    <div key={optionType}>
                      <label className="text-sm font-medium capitalize">
                        {optionType}:{" "}
                        <span className="text-muted-foreground">
                          {selectedVariant?.options[
                            optionType as keyof typeof selectedVariant.options
                          ] || "Select"}
                        </span>
                      </label>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {options.map((option) => {
                          const variant = product.variants.find(
                            (v) =>
                              v.options[optionType as keyof typeof v.options] ===
                              option
                          )
                          const isSelected =
                            selectedVariant?.options[
                              optionType as keyof typeof selectedVariant.options
                            ] === option
                          const isUnavailable = variant && variant.inventory === 0

                          return (
                            <button
                              key={option}
                              onClick={() => variant && setSelectedVariant(variant)}
                              disabled={isUnavailable}
                              className={cn(
                                "rounded-md border px-4 py-2 text-sm transition-colors",
                                isSelected
                                  ? "border-foreground bg-foreground text-background"
                                  : "border-border hover:border-foreground",
                                isUnavailable &&
                                  "cursor-not-allowed opacity-50 line-through"
                              )}
                            >
                              {option}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Quantity and Add to Cart */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center border rounded-md">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="p-3 hover:bg-muted transition-colors disabled:opacity-50"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= currentInventory}
                  className="p-3 hover:bg-muted transition-colors disabled:opacity-50"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                size="lg"
                className="flex-1 sm:flex-none sm:min-w-[200px]"
                onClick={handleAddToCart}
                disabled={stockStatus === "out-of-stock"}
              >
                {stockStatus === "out-of-stock" ? "Out of Stock" : "Add to Cart"}
              </Button>

              <Button 
                variant="outline" 
                size="icon" 
                className={cn(
                  "shrink-0 transition-colors duration-200",
                  isWishlisted && "border-red-200 bg-red-50 hover:bg-red-100"
                )}
                onClick={() => toggleWishlist(product.id)}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart 
                  className={cn(
                    "h-5 w-5 transition-colors duration-200",
                    isWishlisted && "fill-red-500 text-red-500"
                  )} 
                />
              </Button>
            </div>

            {/* Trust badges */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t pt-8">
              <div className="text-center">
                <Truck className="mx-auto h-5 w-5 text-muted-foreground" />
                <p className="mt-2 text-xs font-medium">Free Shipping</p>
                <p className="text-xs text-muted-foreground">Over $150</p>
              </div>
              <div className="text-center">
                <RotateCcw className="mx-auto h-5 w-5 text-muted-foreground" />
                <p className="mt-2 text-xs font-medium">Easy Returns</p>
                <p className="text-xs text-muted-foreground">30 Days</p>
              </div>
              <div className="text-center">
                <Shield className="mx-auto h-5 w-5 text-muted-foreground" />
                <p className="mt-2 text-xs font-medium">Secure</p>
                <p className="text-xs text-muted-foreground">Payment</p>
              </div>
            </div>

            {/* Product details accordion */}
            <Accordion type="single" collapsible className="mt-8 border-t">
              <AccordionItem value="description">
                <AccordionTrigger>Description</AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="details">
                <AccordionTrigger>Product Details</AccordionTrigger>
                <AccordionContent>
                  <dl className="space-y-3">
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Material</dt>
                      <dd className="font-medium">{product.metadata.material}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Dimensions</dt>
                      <dd className="font-medium">{product.metadata.dimensions}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Weight</dt>
                      <dd className="font-medium">{product.metadata.weight}</dd>
                    </div>
                  </dl>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="care">
                <AccordionTrigger>Care Instructions</AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground">
                    {product.metadata.careInstructions}
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="shipping">
                <AccordionTrigger>Shipping & Returns</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 text-muted-foreground">
                    <p>
                      Free standard shipping on orders over $150. Express and
                      next-day delivery options available at checkout.
                    </p>
                    <p>
                      We offer a 30-day return policy. Items must be unused and in
                      original packaging. Contact us to initiate a return.
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  )
}
