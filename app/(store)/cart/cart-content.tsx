"use client"

import Link from "next/link"
import Image from "next/image"
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/data"

export function CartContent() {
  const { items, removeItem, updateQuantity, subtotal, itemCount } = useCart()

  const freeShippingThreshold = 150
  const remainingForFreeShipping = freeShippingThreshold - subtotal
  const estimatedTax = subtotal * 0.08
  const shipping = subtotal >= freeShippingThreshold ? 0 : 15
  const total = subtotal + estimatedTax + shipping

  if (items.length === 0) {
    return (
      <div className="mt-16 flex flex-col items-center justify-center text-center">
        <div className="rounded-full bg-muted p-8">
          <svg
            className="h-16 w-16 text-muted-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
        </div>
        <h2 className="mt-6 text-xl font-semibold">Your cart is empty</h2>
        <p className="mt-2 text-muted-foreground">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Button asChild className="mt-6">
          <Link href="/shop">Start Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-12">
      {/* Cart items */}
      <div className="lg:col-span-7">
        {/* Free shipping progress */}
        {remainingForFreeShipping > 0 && (
          <div className="mb-6 rounded-lg bg-muted p-4">
            <p className="text-sm">
              Add{" "}
              <span className="font-semibold">
                {formatPrice(remainingForFreeShipping)}
              </span>{" "}
              more to qualify for free shipping!
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-background">
              <div
                className="h-full bg-foreground transition-all"
                style={{
                  width: `${Math.min((subtotal / freeShippingThreshold) * 100, 100)}%`,
                }}
              />
            </div>
          </div>
        )}

        {remainingForFreeShipping <= 0 && (
          <div className="mb-6 rounded-lg bg-green-50 p-4 text-green-800">
            <p className="text-sm font-medium">
              You've qualified for free shipping!
            </p>
          </div>
        )}

        {/* Items */}
        <div className="divide-y">
          {items.map((item) => {
            const price = item.variant?.price || item.product.price
            return (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="flex gap-4 py-6 sm:gap-6"
              >
                <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-40 sm:w-32">
                  <Image
                    src={
                      item.variant?.image?.url ||
                      item.product.images[0]?.url ||
                      ""
                    }
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex justify-between">
                      <div>
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="font-medium hover:underline"
                        >
                          {item.product.name}
                        </Link>
                        {item.variant && (
                          <p className="mt-1 text-sm text-muted-foreground">
                            {item.variant.name}
                          </p>
                        )}
                      </div>
                      <p className="font-medium">{formatPrice(price * item.quantity)}</p>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {formatPrice(price)} each
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border rounded-md">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.variantId,
                            item.quantity - 1
                          )
                        }
                        className="p-2 hover:bg-muted transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.variantId,
                            item.quantity + 1
                          )
                        }
                        className="p-2 hover:bg-muted transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.variantId)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                      <span className="sr-only">Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Order summary */}
      <div className="mt-8 lg:col-span-5 lg:mt-0">
        <div className="sticky top-24 rounded-lg border bg-card p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>

          {/* Promo code */}
          <div className="mt-6">
            <label className="text-sm font-medium">Promo Code</label>
            <div className="mt-2 flex gap-2">
              <Input placeholder="Enter code" />
              <Button variant="outline">Apply</Button>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
              </span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Estimated Shipping</span>
              <span>
                {shipping === 0 ? (
                  <span className="text-green-600">Free</span>
                ) : (
                  formatPrice(shipping)
                )}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Estimated Tax</span>
              <span>{formatPrice(estimatedTax)}</span>
            </div>
            <div className="border-t pt-3">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>

          <Button asChild size="lg" className="mt-6 w-full">
            <Link href="/checkout">
              Proceed to Checkout
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Secure checkout powered by Stripe
          </p>
        </div>
      </div>
    </div>
  )
}
