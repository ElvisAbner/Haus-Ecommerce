"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { CheckCircle2, Package, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatPrice } from "@/lib/data"

interface OrderData {
  orderNumber: string
  email: string
  items: {
    name: string
    variantName: string | null
    price: number
    quantity: number
    image: string
  }[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  shippingAddress: {
    firstName: string
    lastName: string
    address1: string
    address2?: string
    city: string
    state: string
    zip: string
    country: string
  }
  createdAt: string
}

export function SuccessContent() {
  const [order, setOrder] = useState<OrderData | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem("haus-last-order")
    if (stored) {
      setOrder(JSON.parse(stored))
    }
  }, [])

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold">No order found</h1>
        <p className="mt-2 text-muted-foreground">
          It looks like you haven't placed an order yet.
        </p>
        <Button asChild className="mt-6">
          <Link href="/shop">Start Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Success header */}
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-10 w-10 text-green-600" />
        </div>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">
          Thank you for your order!
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Order {order.orderNumber}
        </p>
      </div>

      {/* Order details card */}
      <div className="mt-10 rounded-lg border bg-card">
        <div className="border-b px-6 py-4">
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">
                Confirmation email sent to
              </p>
              <p className="font-medium">{order.email}</p>
            </div>
          </div>
        </div>

        <div className="border-b px-6 py-4">
          <div className="flex items-center gap-3">
            <Package className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Shipping to</p>
              <p className="font-medium">
                {order.shippingAddress.firstName} {order.shippingAddress.lastName}
              </p>
              <p className="text-sm text-muted-foreground">
                {order.shippingAddress.address1}
                {order.shippingAddress.address2 && `, ${order.shippingAddress.address2}`}
                <br />
                {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                {order.shippingAddress.zip}
              </p>
            </div>
          </div>
        </div>

        {/* Order items */}
        <div className="px-6 py-4">
          <h3 className="font-medium">Order Items</h3>
          <div className="mt-4 space-y-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={item.image || ""}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 justify-between">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    {item.variantName && (
                      <p className="text-sm text-muted-foreground">
                        {item.variantName}
                      </p>
                    )}
                    <p className="text-sm text-muted-foreground">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-medium">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order totals */}
        <div className="border-t px-6 py-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>
                {order.shipping === 0 ? "Free" : formatPrice(order.shipping)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span>{formatPrice(order.tax)}</span>
            </div>
            <div className="flex justify-between border-t pt-2 text-lg font-semibold">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Button asChild size="lg">
          <Link href="/shop">Continue Shopping</Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link href="/account/orders">View Order History</Link>
        </Button>
      </div>

      {/* Help */}
      <div className="mt-12 text-center">
        <p className="text-sm text-muted-foreground">
          Need help?{" "}
          <Link href="/contact" className="font-medium hover:underline">
            Contact our support team
          </Link>
        </p>
      </div>
    </div>
  )
}
