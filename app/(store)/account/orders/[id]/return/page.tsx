"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle2, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { formatPrice } from "@/lib/utils"
import { useOrderStore } from "@/lib/order-store"
import type { ReturnReason, ReturnItem, ReturnRequest } from "@/lib/types"

const returnReasons: { value: ReturnReason; label: string }[] = [
  { value: "wrong_size", label: "Wrong size" },
  { value: "damaged_item", label: "Damaged item" },
  { value: "changed_mind", label: "Changed mind" },
  { value: "incorrect_item", label: "Incorrect item received" },
  { value: "defective", label: "Defective product" },
  { value: "other", label: "Other" },
]

interface SelectedItem {
  productId: string
  variantId: string | null
  quantity: number
  maxQuantity: number
  reason: ReturnReason | ""
  name: string
  variantName: string | null
  image: string
}

export default function ReturnPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { getOrder, getReturnRequestsForOrder, createReturnRequest } = useOrderStore()
  
  const [selectedItems, setSelectedItems] = useState<Map<string, SelectedItem>>(new Map())
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedReturn, setSubmittedReturn] = useState<ReturnRequest | null>(null)

  const order = getOrder(id)
  const existingReturns = order ? getReturnRequestsForOrder(order.id) : []

  // Check if an item already has a pending/approved return
  const getItemReturnStatus = (productId: string, variantId: string | null) => {
    for (const ret of existingReturns) {
      if (ret.status === "pending" || ret.status === "approved") {
        const item = ret.items.find(i => i.productId === productId && i.variantId === variantId)
        if (item) return ret.status
      }
    }
    return null
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">Order not found</h1>
          <p className="mt-2 text-muted-foreground">
            The order you are looking for does not exist.
          </p>
          <Button asChild className="mt-4">
            <Link href="/account/orders">View Your Orders</Link>
          </Button>
        </div>
      </div>
    )
  }

  // Check if order is eligible for returns (must be delivered/fulfilled)
  const isEligibleForReturn = order.fulfillmentStatus === "delivered" || order.fulfillmentStatus === "fulfilled"

  if (!isEligibleForReturn) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link 
            href={`/account/orders/${order.id}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Order
          </Link>
        </div>
        <Card>
          <CardContent className="py-12 text-center">
            <Package className="mx-auto h-12 w-12 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">Return Not Available</h2>
            <p className="mt-2 text-muted-foreground">
              This order is not yet eligible for returns. Returns can only be initiated after your order has been delivered.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Current status: <Badge variant="outline">{order.fulfillmentStatus}</Badge>
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Success state
  if (submittedReturn) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Card>
          <CardContent className="py-12 text-center">
            <CheckCircle2 className="mx-auto h-16 w-16 text-green-600" />
            <h2 className="mt-4 text-2xl font-semibold">Return Request Submitted</h2>
            <p className="mt-2 text-muted-foreground">
              Your return request has been submitted successfully.
            </p>
            <div className="mt-6 rounded-lg bg-muted/50 p-4">
              <p className="text-sm text-muted-foreground">Return Request Number</p>
              <p className="mt-1 font-mono text-lg font-semibold">{submittedReturn.returnNumber}</p>
            </div>
            <div className="mt-6 space-y-2">
              <p className="text-sm text-muted-foreground">
                We will review your request and send you return instructions via email within 1-2 business days.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button asChild>
                <Link href={`/account/orders/${order.id}`}>View Order Details</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/account/orders">All Orders</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const toggleItem = (item: typeof order.items[0]) => {
    const key = `${item.productId}-${item.variantId}`
    const newSelected = new Map(selectedItems)
    
    if (newSelected.has(key)) {
      newSelected.delete(key)
    } else {
      newSelected.set(key, {
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
        maxQuantity: item.quantity,
        reason: "",
        name: item.name,
        variantName: item.variantName,
        image: item.image,
      })
    }
    
    setSelectedItems(newSelected)
  }

  const updateItemQuantity = (key: string, quantity: number) => {
    const newSelected = new Map(selectedItems)
    const item = newSelected.get(key)
    if (item) {
      item.quantity = Math.min(Math.max(1, quantity), item.maxQuantity)
      newSelected.set(key, item)
      setSelectedItems(newSelected)
    }
  }

  const updateItemReason = (key: string, reason: ReturnReason) => {
    const newSelected = new Map(selectedItems)
    const item = newSelected.get(key)
    if (item) {
      item.reason = reason
      newSelected.set(key, item)
      setSelectedItems(newSelected)
    }
  }

  const canSubmit = selectedItems.size > 0 && 
    Array.from(selectedItems.values()).every(item => item.reason !== "")

  const handleSubmit = async () => {
    if (!canSubmit) return

    setIsSubmitting(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    const returnItems: ReturnItem[] = Array.from(selectedItems.values()).map(item => ({
      productId: item.productId,
      variantId: item.variantId,
      name: item.name,
      variantName: item.variantName,
      quantity: item.quantity,
      reason: item.reason as ReturnReason,
      image: item.image,
    }))

    const newReturn = createReturnRequest(order.id, returnItems, notes || undefined)
    setSubmittedReturn(newReturn)
    setIsSubmitting(false)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6">
        <Link 
          href={`/account/orders/${order.id}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Order
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Start a Return
        </h1>
        <p className="mt-2 text-muted-foreground">
          Order {order.orderNumber}
        </p>
      </div>

      {/* Customer Info */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Customer Information</CardTitle>
        </CardHeader>
        <CardContent className="text-sm">
          <p className="font-medium">{order.customer.firstName} {order.customer.lastName}</p>
          <p className="text-muted-foreground">{order.customer.email}</p>
        </CardContent>
      </Card>

      {/* Select Items */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Select Items to Return</CardTitle>
          <CardDescription>
            Choose the items you wish to return and provide a reason for each.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="divide-y">
            {order.items.map((item, index) => {
              const key = `${item.productId}-${item.variantId}`
              const isSelected = selectedItems.has(key)
              const selectedItem = selectedItems.get(key)
              const returnStatus = getItemReturnStatus(item.productId, item.variantId)

              return (
                <div key={index} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex gap-4">
                    {/* Checkbox */}
                    <div className="flex items-start pt-1">
                      <Checkbox
                        id={`item-${index}`}
                        checked={isSelected}
                        onCheckedChange={() => toggleItem(item)}
                        disabled={returnStatus !== null}
                      />
                    </div>

                    {/* Image */}
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between">
                        <div>
                          <Label 
                            htmlFor={`item-${index}`}
                            className={`font-medium ${returnStatus ? "text-muted-foreground" : "cursor-pointer"}`}
                          >
                            {item.name}
                          </Label>
                          {item.variantName && (
                            <p className="text-sm text-muted-foreground">{item.variantName}</p>
                          )}
                          <p className="text-sm text-muted-foreground">
                            Qty: {item.quantity} x {formatPrice(item.price)}
                          </p>
                        </div>
                        <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                      </div>

                      {/* Return status badge */}
                      {returnStatus && (
                        <Badge variant="outline" className="mt-2 w-fit">
                          Return {returnStatus}
                        </Badge>
                      )}

                      {/* Selection options */}
                      {isSelected && !returnStatus && (
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          {/* Quantity selector */}
                          {item.quantity > 1 && (
                            <div>
                              <Label className="text-xs text-muted-foreground">Quantity to return</Label>
                              <Select
                                value={String(selectedItem?.quantity || 1)}
                                onValueChange={(v) => updateItemQuantity(key, parseInt(v))}
                              >
                                <SelectTrigger className="mt-1">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {Array.from({ length: item.quantity }, (_, i) => i + 1).map(q => (
                                    <SelectItem key={q} value={String(q)}>{q}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          )}

                          {/* Reason selector */}
                          <div className={item.quantity > 1 ? "" : "sm:col-span-2"}>
                            <Label className="text-xs text-muted-foreground">Reason for return *</Label>
                            <Select
                              value={selectedItem?.reason || ""}
                              onValueChange={(v) => updateItemReason(key, v as ReturnReason)}
                            >
                              <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Select a reason" />
                              </SelectTrigger>
                              <SelectContent>
                                {returnReasons.map(reason => (
                                  <SelectItem key={reason.value} value={reason.value}>
                                    {reason.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Additional Notes */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Additional Comments</CardTitle>
          <CardDescription>
            Optional: Provide any additional details about your return.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Please describe any issues or additional information..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
          />
        </CardContent>
      </Card>

      {/* Return Policy Note */}
      <Card className="mb-6 bg-muted/30">
        <CardContent className="py-4">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Return Policy:</strong> Items must be in original condition with tags attached. 
            Returns are processed within 5-7 business days after we receive your items. 
            Refunds will be issued to the original payment method.
          </p>
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="outline" asChild>
          <Link href={`/account/orders/${order.id}`}>Cancel</Link>
        </Button>
        <Button 
          onClick={handleSubmit}
          disabled={!canSubmit || isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Return Request"}
        </Button>
      </div>
    </div>
  )
}
