"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect } from "react"
import { Minus, Plus, X } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/data"
import { cn } from "@/lib/utils"

interface CartDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, subtotal, itemCount } = useCart()

  useEffect(() => {
    console.log("[v0] CartDrawer: open changed to", open)
    console.log("[v0] CartDrawer: body[data-scroll-locked] =", document.body.hasAttribute("data-scroll-locked"))
    console.log("[v0] CartDrawer: body.style.overflow =", document.body.style.overflow || "(empty)")
  }, [open])

  const freeShippingThreshold = 150
  const remainingForFreeShipping = freeShippingThreshold - subtotal

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader className="border-b pb-4">
          <SheetTitle className="text-left">
            Cart ({itemCount} {itemCount === 1 ? "item" : "items"})
          </SheetTitle>
          <SheetDescription className="sr-only">
            Review and manage items in your shopping cart
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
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
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <div>
              <p className="font-medium">Your cart is empty</p>
              <p className="text-sm text-muted-foreground">
                Add some items to get started
              </p>
            </div>
            <Button asChild onClick={() => onOpenChange(false)}>
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* Free shipping progress */}
            {remainingForFreeShipping > 0 && (
              <div className="border-b py-3">
                <p className="text-sm text-center">
                  Add{" "}
                  <span className="font-medium">
                    {formatPrice(remainingForFreeShipping)}
                  </span>{" "}
                  more for free shipping
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-foreground transition-all"
                    style={{
                      width: `${Math.min((subtotal / freeShippingThreshold) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Cart items */}
            <div className="flex-1 overflow-y-auto py-4">
              <div className="flex flex-col gap-4">
                {items.map((item) => {
                  const price = item.variant?.price || item.product.price
                  return (
                    <div
                      key={`${item.productId}-${item.variantId}`}
                      className="flex gap-4"
                    >
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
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
                        <div className="flex justify-between gap-2">
                          <div>
                            <Link
                              href={`/product/${item.product.slug}`}
                              className="font-medium hover:underline"
                              onClick={() => onOpenChange(false)}
                            >
                              {item.product.name}
                            </Link>
                            {item.variant && (
                              <p className="text-sm text-muted-foreground">
                                {item.variant.name}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() =>
                              removeItem(item.productId, item.variantId)
                            }
                            className="text-muted-foreground hover:text-foreground"
                          >
                            <X className="h-4 w-4" />
                            <span className="sr-only">Remove</span>
                          </button>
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
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-sm">
                              {item.quantity}
                            </span>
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
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="font-medium">
                            {formatPrice(price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t pt-4 space-y-4">
              <div className="flex justify-between text-lg font-medium">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Shipping and taxes calculated at checkout
              </p>
              <div className="flex flex-col gap-2">
                <Button asChild size="lg" onClick={() => onOpenChange(false)}>
                  <Link href="/checkout">Checkout</Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  onClick={() => onOpenChange(false)}
                >
                  <Link href="/cart">View Cart</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
