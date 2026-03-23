"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronRight, Package } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatPrice } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { useOrderStore, paymentStatusConfig, fulfillmentStatusConfig } from "@/lib/order-store"

export default function OrdersPage() {
  const { orders } = useOrderStore()

  // In a real app, these would be the logged-in user's orders
  const userOrders = orders.slice(0, 3)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/account" className="hover:text-foreground">
          Account
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Orders</span>
      </nav>

      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Order History
      </h1>
      <p className="mt-2 text-muted-foreground">
        View and track your previous orders
      </p>

      {userOrders.length === 0 ? (
        <div className="mt-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Package className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="mt-4 text-lg font-semibold">No orders yet</h2>
          <p className="mt-2 text-muted-foreground">
            When you place orders, they'll appear here
          </p>
          <Button asChild className="mt-6">
            <Link href="/shop">Start Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {userOrders.map((order) => (
            <div key={order.id} className="rounded-lg border bg-card">
              {/* Order header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4">
                <div className="flex flex-wrap items-center gap-4 sm:gap-8">
                  <div>
                    <p className="text-sm text-muted-foreground">Order</p>
                    <p className="font-medium">{order.orderNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total</p>
                    <p className="font-medium">{formatPrice(order.total)}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge
                    className={cn(
                      "font-normal",
                      fulfillmentStatusConfig[order.fulfillmentStatus || "unfulfilled"].className
                    )}
                  >
                    {fulfillmentStatusConfig[order.fulfillmentStatus || "unfulfilled"].label}
                  </Badge>
                </div>
              </div>

              {/* Order items */}
              <div className="px-6 py-4">
                <div className="space-y-4">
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

              {/* Order footer */}
              <div className="flex items-center justify-between border-t px-6 py-4">
                <p className="text-sm text-muted-foreground">
                  {order.items.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                  items
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/track-order?order=${order.orderNumber}`}>Track Order</Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/account/orders/${order.id}`}>View Details</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
