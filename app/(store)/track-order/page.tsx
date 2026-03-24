"use client"

import { Suspense, useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  CreditCard,
  RotateCcw,
} from "lucide-react"
import { formatPrice } from "@/lib/utils"
import { cn } from "@/lib/utils"
import {
  useOrderStore,
  fulfillmentStatusConfig,
  fulfillmentStatusOrder,
} from "@/lib/order-store"
import type { Order, FulfillmentStatus, ReturnRequest } from "@/lib/types"

// Timeline steps for visual representation
const timelineSteps = [
  { status: "placed", label: "Order Placed", icon: Package },
  { status: "paid", label: "Paid", icon: CreditCard },
  { status: "processing", label: "Processing", icon: Clock },
  { status: "packed", label: "Packed", icon: Package },
  { status: "shipped", label: "Shipped", icon: Truck },
  { status: "in_transit", label: "In Transit", icon: Truck },
  { status: "out_for_delivery", label: "Out for Delivery", icon: Truck },
  { status: "delivered", label: "Delivered", icon: CheckCircle2 },
]

function getEstimatedDelivery(order: Order): string {
  const createdDate = new Date(order.createdAt)
  const estimatedDays = order.shippingMethod?.estimatedDays || "5-7 business days"
  const minDays = parseInt(estimatedDays.split("-")[0]) || 5
  const maxDays = parseInt(estimatedDays.split("-")[1]) || 7

  const minDate = new Date(createdDate)
  minDate.setDate(minDate.getDate() + minDays)

  const maxDate = new Date(createdDate)
  maxDate.setDate(maxDate.getDate() + maxDays)

  return `${minDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })} - ${maxDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })}`
}

function TrackOrderContent() {
  const searchParams = useSearchParams()
  const { getOrderByNumber, getReturnRequestsForOrder } = useOrderStore()

  const [orderNumber, setOrderNumber] = useState("")
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null)
  const [orderReturns, setOrderReturns] = useState<ReturnRequest[]>([])
  const [error, setError] = useState("")

  // Check for order number in URL on mount
  useEffect(() => {
    const orderParam = searchParams.get("order")
    if (orderParam) {
      setOrderNumber(orderParam)
      const order = getOrderByNumber(orderParam)
      if (order) {
        setSearchedOrder(order)
        setOrderReturns(getReturnRequestsForOrder(order.id))
      }
    }
  }, [searchParams, getOrderByNumber, getReturnRequestsForOrder])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!orderNumber.trim()) {
      setError("Please enter an order number")
      return
    }

    const order = getOrderByNumber(orderNumber.trim())
    if (order) {
      setSearchedOrder(order)
      setOrderReturns(getReturnRequestsForOrder(order.id))
    } else {
      setError("Order not found. Please check your order number and try again.")
      setSearchedOrder(null)
      setOrderReturns([])
    }
  }

  // Determine which timeline steps are completed based on fulfillment status
  const getStepStatus = (stepStatus: string) => {
    if (!searchedOrder) return false

    if (searchedOrder.fulfillmentStatus === "cancelled") {
      return (
        stepStatus === "placed" ||
        (stepStatus === "paid" && searchedOrder.paymentStatus === "paid")
      )
    }

    const fulfillmentIndex = fulfillmentStatusOrder.indexOf(
      searchedOrder.fulfillmentStatus || "unfulfilled"
    )
    const stepIndex = fulfillmentStatusOrder.indexOf(stepStatus as FulfillmentStatus)

    if (stepStatus === "placed") return true
    if (stepStatus === "paid") return searchedOrder.paymentStatus === "paid"

    return stepIndex !== -1 && stepIndex <= fulfillmentIndex
  }

  const fulfillmentStatus = searchedOrder?.fulfillmentStatus || "unfulfilled"

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Track Your Order
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Enter your order number to see the latest status and tracking information.
        </p>
      </div>

      <form onSubmit={handleSearch} className="mt-8">
        <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
          <Input
            type="text"
            placeholder="Order number (e.g., HAUS-10001)"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="flex-1"
          />
          <Button type="submit">Track Order</Button>
        </div>
        {error && (
          <p className="mt-2 text-center text-sm text-destructive">{error}</p>
        )}
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Try "HAUS-10001" or "HAUS-10002" for demo
        </p>
      </form>

      {searchedOrder && (
        <div className="mt-12 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Order {searchedOrder.orderNumber}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Placed on{" "}
                    {new Date(searchedOrder.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <Badge
                  className={cn(
                    "font-normal",
                    fulfillmentStatusConfig[fulfillmentStatus].className
                  )}
                >
                  {fulfillmentStatusConfig[fulfillmentStatus].label}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm">
                <Truck className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Estimated delivery:</span>
                <span className="font-medium">
                  {getEstimatedDelivery(searchedOrder)}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Shipment Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between overflow-x-auto pb-2">
                {timelineSteps.map((step, index) => {
                  const isCompleted = getStepStatus(step.status)
                  const isCurrent =
                    step.status === searchedOrder.fulfillmentStatus ||
                    (step.status === "paid" &&
                      searchedOrder.paymentStatus === "paid" &&
                      searchedOrder.fulfillmentStatus === "unfulfilled")
                  const Icon = step.icon

                  return (
                    <div
                      key={step.status}
                      className="flex min-w-[70px] flex-1 flex-col items-center"
                    >
                      <div className="relative flex w-full items-center">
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
                              isCompleted &&
                                getStepStatus(timelineSteps[index + 1]?.status)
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
                          "mt-2 text-center text-xs",
                          isCompleted || isCurrent
                            ? "font-medium text-foreground"
                            : "text-muted-foreground"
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

          <div className="grid gap-6 sm:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Tracking Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                {searchedOrder.carrier ? (
                  <>
                    <p className="text-sm text-muted-foreground">Carrier</p>
                    <p className="font-medium">{searchedOrder.carrier}</p>
                    {searchedOrder.trackingNumber && (
                      <>
                        <p className="mt-3 text-sm text-muted-foreground">
                          Tracking Number
                        </p>
                        <p className="font-mono text-sm">
                          {searchedOrder.trackingNumber}
                        </p>
                      </>
                    )}
                    <Button variant="outline" size="sm" className="mt-4 w-full">
                      Track on {searchedOrder.carrier}
                    </Button>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Tracking information will be available once your order ships.
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Shipping Address
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="font-medium">
                  {searchedOrder.shippingAddress.firstName}{" "}
                  {searchedOrder.shippingAddress.lastName}
                </p>
                <p className="text-muted-foreground">
                  {searchedOrder.shippingAddress.address1}
                </p>
                <p className="text-muted-foreground">
                  {searchedOrder.shippingAddress.city},{" "}
                  {searchedOrder.shippingAddress.state}{" "}
                  {searchedOrder.shippingAddress.zip}
                </p>
                <p className="text-muted-foreground">
                  {searchedOrder.shippingAddress.country}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="divide-y">
                {searchedOrder.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                  >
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
                ))}
              </div>
            </CardContent>
          </Card>

          {orderReturns.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RotateCcw className="h-5 w-5" />
                  Return Requests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {orderReturns.map((ret) => (
                    <div
                      key={ret.id}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <div>
                        <p className="font-medium">{ret.returnNumber}</p>
                        <p className="text-sm text-muted-foreground">
                          {ret.items.length} item{ret.items.length > 1 ? "s" : ""} -{" "}
                          {new Date(ret.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={cn(
                          ret.status === "pending" && "bg-amber-100 text-amber-800",
                          ret.status === "approved" && "bg-green-100 text-green-800",
                          ret.status === "rejected" && "bg-red-100 text-red-800",
                          ret.status === "completed" && "bg-blue-100 text-blue-800"
                        )}
                      >
                        {ret.status.charAt(0).toUpperCase() + ret.status.slice(1)}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
            {searchedOrder.fulfillmentStatus === "delivered" ||
            searchedOrder.fulfillmentStatus === "fulfilled" ? (
              orderReturns.some((r) => r.status === "pending") ? (
                <Button variant="outline" disabled>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Return Request Pending
                </Button>
              ) : (
                <Button variant="outline" asChild>
                  <Link href={`/account/orders/${searchedOrder.id}/return`}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Start a Return
                  </Link>
                </Button>
              )
            ) : (
              <Button variant="outline" disabled>
                <RotateCcw className="mr-2 h-4 w-4" />
                Returns available after delivery
              </Button>
            )}
            <Button variant="outline" asChild>
              <Link href="/contact">Need Help?</Link>
            </Button>
          </div>
        </div>
      )}

      {!searchedOrder && (
        <section className="mt-16 rounded-lg border bg-muted/30 p-8 text-center">
          <h2 className="text-xl font-semibold">Need help with your order?</h2>
          <p className="mt-2 text-muted-foreground">
            Our customer service team is here to assist you.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Button asChild variant="outline">
              <Link href="/faq">View FAQ</Link>
            </Button>
            <Button asChild>
              <Link href="/contact">Contact Support</Link>
            </Button>
          </div>
        </section>
      )}
    </div>
  )
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-4 py-12">Loading...</div>}>
      <TrackOrderContent />
    </Suspense>
  )
}
