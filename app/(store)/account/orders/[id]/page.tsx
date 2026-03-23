"use client"

import { use } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ChevronRight, Package, Truck, CheckCircle, Clock, CreditCard, MapPin, RotateCcw } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { formatPrice } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { 
  useOrderStore, 
  fulfillmentStatusConfig, 
  paymentStatusConfig,
  fulfillmentStatusOrder,
} from "@/lib/order-store"
import { products } from "@/lib/data"
import type { FulfillmentStatus } from "@/lib/types"

// Timeline steps for visual representation
const timelineSteps = [
  { status: "placed", label: "Order Placed", icon: Package },
  { status: "paid", label: "Paid", icon: CreditCard },
  { status: "processing", label: "Processing", icon: Clock },
  { status: "packed", label: "Packed", icon: Package },
  { status: "shipped", label: "Shipped", icon: Truck },
  { status: "in_transit", label: "In Transit", icon: Truck },
  { status: "out_for_delivery", label: "Out for Delivery", icon: Truck },
  { status: "delivered", label: "Delivered", icon: CheckCircle },
]

export default function OrderDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = use(params)
  const { getOrder, getReturnRequestsForOrder } = useOrderStore()
  const order = getOrder(id)
  const orderReturns = order ? getReturnRequestsForOrder(order.id) : []

  if (!order) {
    notFound()
  }

  // Determine which timeline steps are completed based on fulfillment status
  const getStepStatus = (stepStatus: string) => {
    if (order.fulfillmentStatus === "cancelled") {
      return stepStatus === "placed" || (stepStatus === "paid" && order.paymentStatus === "paid")
    }
    
    const fulfillmentIndex = fulfillmentStatusOrder.indexOf(order.fulfillmentStatus || "unfulfilled")
    const stepIndex = fulfillmentStatusOrder.indexOf(stepStatus as FulfillmentStatus)
    
    if (stepStatus === "placed") return true
    if (stepStatus === "paid") return order.paymentStatus === "paid"
    
    return stepIndex !== -1 && stepIndex <= fulfillmentIndex
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/account" className="hover:text-foreground">
          Account
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/account/orders" className="hover:text-foreground">
          Orders
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">{order.orderNumber}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {order.orderNumber}
          </h1>
          <p className="mt-2 text-muted-foreground">
            Placed on{" "}
            {new Date(order.createdAt).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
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

      {/* Shipping Progress Timeline */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Order Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between overflow-x-auto pb-2">
            {timelineSteps.map((step, index) => {
              const isCompleted = getStepStatus(step.status)
              const isCurrent = 
                (step.status === order.fulfillmentStatus) ||
                (step.status === "paid" && order.paymentStatus === "paid" && order.fulfillmentStatus === "unfulfilled")
              const Icon = step.icon

              return (
                <div 
                  key={step.status}
                  className="flex flex-col items-center flex-1 min-w-[70px]"
                >
                  <div className="relative flex items-center w-full">
                    {index > 0 && (
                      <div 
                        className={cn(
                          "absolute left-0 right-1/2 top-1/2 h-0.5 -translate-y-1/2",
                          isCompleted ? "bg-foreground" : "bg-muted"
                        )}
                      />
                    )}
                    {index < timelineSteps.length - 1 && (
                      <div 
                        className={cn(
                          "absolute left-1/2 right-0 top-1/2 h-0.5 -translate-y-1/2",
                          isCompleted && getStepStatus(timelineSteps[index + 1]?.status) 
                            ? "bg-foreground" 
                            : "bg-muted"
                        )}
                      />
                    )}
                    
                    <div 
                      className={cn(
                        "relative z-10 mx-auto flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors",
                        isCompleted 
                          ? "border-foreground bg-foreground text-background" 
                          : isCurrent
                            ? "border-foreground bg-background text-foreground"
                            : "border-muted bg-background text-muted-foreground"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <span 
                    className={cn(
                      "mt-2 text-xs text-center",
                      isCompleted || isCurrent ? "text-foreground font-medium" : "text-muted-foreground"
                    )}
                  >
                    {step.label}
                  </span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Order Items */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item, index) => {
                  const product = products.find(p => p.id === item.productId)
                  return (
                    <div key={index} className="flex gap-4">
                      <div className="relative h-20 w-20 overflow-hidden rounded-lg bg-muted">
                        <Image
                          src={product?.images[0]?.url || item.image || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        {item.variantName && (
                          <p className="text-sm text-muted-foreground">{item.variantName}</p>
                        )}
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <Separator className="my-4" />
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>{formatPrice(order.tax)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>{formatPrice(order.total)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Shipping Address */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="h-4 w-4" />
                Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium">
                {order.shippingAddress.firstName} {order.shippingAddress.lastName}
              </p>
              <p className="text-sm text-muted-foreground">{order.shippingAddress.address1}</p>
              <p className="text-sm text-muted-foreground">
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
              </p>
              <p className="text-sm text-muted-foreground">{order.shippingAddress.country}</p>
            </CardContent>
          </Card>

          {/* Tracking Info */}
          {(order.trackingNumber || order.carrier) && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Truck className="h-4 w-4" />
                  Tracking
                </CardTitle>
              </CardHeader>
              <CardContent>
                {order.carrier && (
                  <div className="mb-2">
                    <p className="text-sm text-muted-foreground">Carrier</p>
                    <p className="font-medium">{order.carrier}</p>
                  </div>
                )}
                {order.trackingNumber && (
                  <div>
                    <p className="text-sm text-muted-foreground">Tracking Number</p>
                    <p className="font-mono text-sm">{order.trackingNumber}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Return Status */}
          {orderReturns.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <RotateCcw className="h-4 w-4" />
                  Return Requests
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {orderReturns.map((ret) => (
                  <div key={ret.id} className="rounded border p-2">
                    <p className="text-sm font-medium">{ret.returnNumber}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">
                        {ret.items.length} item{ret.items.length > 1 ? "s" : ""}
                      </p>
                      <Badge variant="outline" className="text-xs">
                        {ret.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <Button variant="outline" asChild>
              <Link href={`/track-order?order=${order.orderNumber}`}>Track Order</Link>
            </Button>
            {/* Return button */}
            {(order.fulfillmentStatus === "delivered" || order.fulfillmentStatus === "fulfilled") ? (
              orderReturns.some(r => r.status === "pending") ? (
                <Button variant="outline" disabled>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Return Pending
                </Button>
              ) : (
                <Button variant="outline" asChild>
                  <Link href={`/account/orders/${order.id}/return`}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Start a Return
                  </Link>
                </Button>
              )
            ) : null}
            <Button variant="outline" asChild>
              <Link href="/contact">Need Help?</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
