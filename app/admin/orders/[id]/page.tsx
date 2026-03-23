"use client"

import { use, useState } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { 
  ArrowLeft, 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle,
  Clock,
  CreditCard,
  MapPin,
  StickyNote,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { products } from "@/lib/data"
import { formatPrice } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { 
  useOrderStore, 
  paymentStatusConfig, 
  fulfillmentStatusConfig,
  fulfillmentStatusOrder,
  isStatusReached,
} from "@/lib/order-store"
import type { PaymentStatus, FulfillmentStatus } from "@/lib/types"

const paymentOptions: PaymentStatus[] = ["pending", "paid", "refunded"]
const fulfillmentOptions: FulfillmentStatus[] = [
  "unfulfilled",
  "processing",
  "packed",
  "shipped",
  "in_transit",
  "out_for_delivery",
  "delivered",
  "fulfilled",
  "cancelled",
]

const carriers = ["UPS", "FedEx", "USPS", "DHL", "OnTrac", "Other"]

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
  { status: "fulfilled", label: "Fulfilled", icon: CheckCircle },
]

export default function OrderDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = use(params)
  const { 
    getOrder, 
    updatePaymentStatus, 
    updateFulfillmentStatus,
    updateTrackingInfo,
    updateInternalNotes,
  } = useOrderStore()

  const order = getOrder(id)

  const [trackingNumber, setTrackingNumber] = useState(order?.trackingNumber || "")
  const [carrier, setCarrier] = useState(order?.carrier || "")
  const [notes, setNotes] = useState(order?.internalNotes || "")

  if (!order) {
    notFound()
  }

  const handleSaveTracking = () => {
    updateTrackingInfo(order.id, trackingNumber, carrier)
  }

  const handleSaveNotes = () => {
    updateInternalNotes(order.id, notes)
  }

  // Determine which timeline steps are completed based on fulfillment status
  const getStepStatus = (stepStatus: string) => {
    if (order.fulfillmentStatus === "cancelled") {
      return stepStatus === "placed" || stepStatus === "paid" && order.paymentStatus === "paid"
    }
    
    // Check if step is completed based on fulfillment status
    const fulfillmentIndex = fulfillmentStatusOrder.indexOf(order.fulfillmentStatus || "unfulfilled")
    const stepIndex = fulfillmentStatusOrder.indexOf(stepStatus as FulfillmentStatus)
    
    // Special handling for placed and paid
    if (stepStatus === "placed") return true
    if (stepStatus === "paid") return order.paymentStatus === "paid"
    
    return stepIndex !== -1 && stepIndex <= fulfillmentIndex
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin/orders">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{order.orderNumber}</h1>
            <Badge 
              className={cn(
                "font-normal",
                paymentStatusConfig[order.paymentStatus || "pending"].className
              )}
            >
              {paymentStatusConfig[order.paymentStatus || "pending"].label}
            </Badge>
            <Badge 
              className={cn(
                "font-normal",
                fulfillmentStatusConfig[order.fulfillmentStatus || "unfulfilled"].className
              )}
            >
              {fulfillmentStatusConfig[order.fulfillmentStatus || "unfulfilled"].label}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {new Date(order.createdAt).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
            })}
          </p>
        </div>
      </div>

      {/* Status Management Bar */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-4 py-4">
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium">Payment:</Label>
            <Select 
              value={order.paymentStatus || "pending"} 
              onValueChange={(value) => updatePaymentStatus(order.id, value as PaymentStatus)}
            >
              <SelectTrigger className="w-32 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {paymentOptions.map((status) => (
                  <SelectItem key={status} value={status}>
                    {paymentStatusConfig[status].label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator orientation="vertical" className="h-8" />

          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium">Fulfillment:</Label>
            <Select 
              value={order.fulfillmentStatus || "unfulfilled"} 
              onValueChange={(value) => updateFulfillmentStatus(order.id, value as FulfillmentStatus)}
            >
              <SelectTrigger className="w-40 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {fulfillmentOptions.map((status) => (
                  <SelectItem key={status} value={status}>
                    {fulfillmentStatusConfig[status].label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator orientation="vertical" className="h-8" />

          {/* Quick Actions */}
          <div className="flex gap-2 ml-auto">
            {order.fulfillmentStatus !== "fulfilled" && order.fulfillmentStatus !== "cancelled" && (
              <Button 
                size="sm"
                onClick={() => updateFulfillmentStatus(order.id, "fulfilled")}
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                Mark Fulfilled
              </Button>
            )}
            {order.fulfillmentStatus !== "cancelled" && (
              <Button 
                size="sm"
                variant="outline"
                onClick={() => updateFulfillmentStatus(order.id, "cancelled")}
              >
                <XCircle className="mr-2 h-4 w-4" />
                Cancel
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Shipping Progress Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Shipping Progress</CardTitle>
          <CardDescription>Track the order through its fulfillment journey</CardDescription>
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
                  className="flex flex-col items-center flex-1 min-w-[80px]"
                >
                  <div className="relative flex items-center w-full">
                    {/* Connector line */}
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
                    
                    {/* Step icon */}
                    <div 
                      className={cn(
                        "relative z-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors",
                        isCompleted 
                          ? "border-foreground bg-foreground text-background" 
                          : isCurrent
                            ? "border-foreground bg-background text-foreground"
                            : "border-muted bg-background text-muted-foreground"
                      )}
                    >
                      <Icon className="h-5 w-5" />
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

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item, index) => {
                  const product = products.find(p => p.id === item.productId)
                  return (
                    <div key={`${item.productId}-${item.variantId}-${index}`} className="flex gap-4">
                      <div className="relative h-20 w-20 overflow-hidden rounded-lg bg-muted">
                        <Image
                          src={product?.images[0]?.url || "/placeholder.svg"}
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
                        <p className="text-sm text-muted-foreground">{formatPrice(item.price)} each</p>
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

          {/* Order Timeline / Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Order Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative space-y-4">
                {[...order.timeline].reverse().map((event, index) => (
                  <div key={event.id} className="flex gap-4">
                    <div className="relative flex flex-col items-center">
                      <div className={cn(
                        "h-3 w-3 rounded-full",
                        index === 0 ? "bg-foreground" : "bg-muted"
                      )} />
                      {index < order.timeline.length - 1 && (
                        <div className="absolute top-3 h-full w-px bg-muted" />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className="font-medium">{event.message}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.timestamp).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Customer */}
          <Card>
            <CardHeader>
              <CardTitle>Customer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-medium">{order.customer.firstName} {order.customer.lastName}</p>
                <p className="text-sm text-muted-foreground">{order.customer.email}</p>
                <p className="text-sm text-muted-foreground">{order.customer.phone}</p>
              </div>
              <Button variant="outline" className="w-full" asChild>
                <Link href={`/admin/customers/${order.customer.id}`}>
                  View Customer
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
              <p className="text-sm text-muted-foreground">{order.shippingAddress.address1}</p>
              <p className="text-sm text-muted-foreground">
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
              </p>
              <p className="text-sm text-muted-foreground">{order.shippingAddress.country}</p>
            </CardContent>
          </Card>

          {/* Tracking Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-4 w-4" />
                Tracking Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="carrier">Carrier</Label>
                <Select value={carrier} onValueChange={setCarrier}>
                  <SelectTrigger id="carrier">
                    <SelectValue placeholder="Select carrier" />
                  </SelectTrigger>
                  <SelectContent>
                    {carriers.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tracking">Tracking Number</Label>
                <Input
                  id="tracking"
                  placeholder="Enter tracking number"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                />
              </div>
              <Button onClick={handleSaveTracking} className="w-full">
                Save Tracking
              </Button>
            </CardContent>
          </Card>

          {/* Internal Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <StickyNote className="h-4 w-4" />
                Internal Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Add internal notes about this order..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
              />
              <Button onClick={handleSaveNotes} variant="outline" className="w-full">
                Save Notes
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
