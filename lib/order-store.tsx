"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { orders as initialOrders } from "@/lib/data"
import type { Order, PaymentStatus, FulfillmentStatus, OrderEvent, OrderEventType, ReturnRequest, ReturnItem, ReturnStatus } from "@/lib/types"

interface OrderStore {
  orders: Order[]
  returnRequests: ReturnRequest[]
  getOrder: (id: string) => Order | undefined
  getOrderByNumber: (orderNumber: string) => Order | undefined
  updatePaymentStatus: (orderId: string, status: PaymentStatus) => void
  updateFulfillmentStatus: (orderId: string, status: FulfillmentStatus) => void
  updateTrackingInfo: (orderId: string, trackingNumber: string, carrier: string) => void
  updateInternalNotes: (orderId: string, notes: string) => void
  addTimelineEvent: (orderId: string, type: OrderEventType, message: string) => void
  // Return request methods
  getReturnRequestsForOrder: (orderId: string) => ReturnRequest[]
  getReturnRequest: (returnId: string) => ReturnRequest | undefined
  createReturnRequest: (orderId: string, items: ReturnItem[], notes?: string) => ReturnRequest
  updateReturnStatus: (returnId: string, status: ReturnStatus) => void
}

const OrderStoreContext = createContext<OrderStore | null>(null)

// Status configuration for display
export const paymentStatusConfig: Record<PaymentStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-amber-100 text-amber-800" },
  paid: { label: "Paid", className: "bg-green-100 text-green-800" },
  refunded: { label: "Refunded", className: "bg-red-100 text-red-800" },
}

export const fulfillmentStatusConfig: Record<FulfillmentStatus, { label: string; className: string }> = {
  unfulfilled: { label: "Unfulfilled", className: "bg-slate-100 text-slate-800" },
  processing: { label: "Processing", className: "bg-blue-100 text-blue-800" },
  packed: { label: "Packed", className: "bg-indigo-100 text-indigo-800" },
  shipped: { label: "Shipped", className: "bg-purple-100 text-purple-800" },
  in_transit: { label: "In Transit", className: "bg-violet-100 text-violet-800" },
  out_for_delivery: { label: "Out for Delivery", className: "bg-cyan-100 text-cyan-800" },
  delivered: { label: "Delivered", className: "bg-emerald-100 text-emerald-800" },
  fulfilled: { label: "Fulfilled", className: "bg-green-100 text-green-800" },
  cancelled: { label: "Cancelled", className: "bg-red-100 text-red-800" },
}

// Fulfillment status order for timeline progression
export const fulfillmentStatusOrder: FulfillmentStatus[] = [
  "unfulfilled",
  "processing",
  "packed",
  "shipped",
  "in_transit",
  "out_for_delivery",
  "delivered",
  "fulfilled",
]

// Helper to determine if a status has been reached
export function isStatusReached(currentStatus: FulfillmentStatus, checkStatus: FulfillmentStatus): boolean {
  if (currentStatus === "cancelled") return checkStatus === "cancelled"
  const currentIndex = fulfillmentStatusOrder.indexOf(currentStatus)
  const checkIndex = fulfillmentStatusOrder.indexOf(checkStatus)
  return currentIndex >= checkIndex
}

// Migrate old orders to new status format
function migrateOrder(order: Order): Order {
  // If already migrated, return as-is
  if (order.paymentStatus && order.fulfillmentStatus) {
    return order
  }

  // Migrate from old status to new payment/fulfillment status
  let paymentStatus: PaymentStatus = "pending"
  let fulfillmentStatus: FulfillmentStatus = "unfulfilled"

  switch (order.status) {
    case "pending":
      paymentStatus = "pending"
      fulfillmentStatus = "unfulfilled"
      break
    case "paid":
      paymentStatus = "paid"
      fulfillmentStatus = "processing"
      break
    case "fulfilled":
      paymentStatus = "paid"
      fulfillmentStatus = "fulfilled"
      break
    case "cancelled":
      paymentStatus = order.timeline.some(e => e.type === "paid") ? "paid" : "pending"
      fulfillmentStatus = "cancelled"
      break
  }

  return {
    ...order,
    paymentStatus,
    fulfillmentStatus,
  }
}

export function OrderStoreProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([])
  const [returnRequests, setReturnRequests] = useState<ReturnRequest[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  // Initialize orders from localStorage or initial data
  useEffect(() => {
    const stored = localStorage.getItem("haus-orders")
    if (stored) {
      try {
        const parsedOrders = JSON.parse(stored) as Order[]
        setOrders(parsedOrders.map(migrateOrder))
      } catch {
        setOrders(initialOrders.map(migrateOrder))
      }
    } else {
      setOrders(initialOrders.map(migrateOrder))
    }

    // Load return requests
    const storedReturns = localStorage.getItem("haus-returns")
    if (storedReturns) {
      try {
        setReturnRequests(JSON.parse(storedReturns))
      } catch {
        setReturnRequests([])
      }
    }

    setIsInitialized(true)
  }, [])

  // Persist orders to localStorage
  useEffect(() => {
    if (isInitialized && orders.length > 0) {
      localStorage.setItem("haus-orders", JSON.stringify(orders))
    }
  }, [orders, isInitialized])

  // Persist return requests to localStorage
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("haus-returns", JSON.stringify(returnRequests))
    }
  }, [returnRequests, isInitialized])

  const getOrder = (id: string) => orders.find(o => o.id === id)
  
  const getOrderByNumber = (orderNumber: string) => 
    orders.find(o => o.orderNumber.toLowerCase() === orderNumber.toLowerCase())

  const updatePaymentStatus = (orderId: string, status: PaymentStatus) => {
    setOrders(prev => prev.map(order => {
      if (order.id !== orderId) return order

      const event: OrderEvent = {
        id: `e${Date.now()}`,
        type: status === "refunded" ? "refunded" : status === "paid" ? "paid" : "placed",
        message: status === "refunded" 
          ? "Payment refunded" 
          : status === "paid" 
            ? "Payment received" 
            : "Awaiting payment",
        timestamp: new Date().toISOString(),
      }

      // Update legacy status based on new statuses
      let legacyStatus = order.status
      if (status === "paid" && order.fulfillmentStatus === "unfulfilled") {
        legacyStatus = "paid"
      }

      return {
        ...order,
        paymentStatus: status,
        status: legacyStatus,
        updatedAt: new Date().toISOString(),
        timeline: [...order.timeline, event],
      }
    }))
  }

  const updateFulfillmentStatus = (orderId: string, status: FulfillmentStatus) => {
    setOrders(prev => prev.map(order => {
      if (order.id !== orderId) return order

      const statusMessages: Record<FulfillmentStatus, string> = {
        unfulfilled: "Order is unfulfilled",
        processing: "Order is being processed",
        packed: "Order has been packed",
        shipped: "Order has been shipped",
        in_transit: "Order is in transit",
        out_for_delivery: "Order is out for delivery",
        delivered: "Order has been delivered",
        fulfilled: "Order has been fulfilled",
        cancelled: "Order has been cancelled",
      }

      const event: OrderEvent = {
        id: `e${Date.now()}`,
        type: status as OrderEventType,
        message: statusMessages[status],
        timestamp: new Date().toISOString(),
      }

      // Update legacy status based on new fulfillment status
      let legacyStatus = order.status
      if (status === "fulfilled" || status === "delivered") {
        legacyStatus = "fulfilled"
      } else if (status === "cancelled") {
        legacyStatus = "cancelled"
      } else if (order.paymentStatus === "paid") {
        legacyStatus = "paid"
      }

      return {
        ...order,
        fulfillmentStatus: status,
        status: legacyStatus,
        updatedAt: new Date().toISOString(),
        timeline: [...order.timeline, event],
      }
    }))
  }

  const updateTrackingInfo = (orderId: string, trackingNumber: string, carrier: string) => {
    setOrders(prev => prev.map(order => {
      if (order.id !== orderId) return order

      return {
        ...order,
        trackingNumber,
        carrier,
        updatedAt: new Date().toISOString(),
      }
    }))
  }

  const updateInternalNotes = (orderId: string, notes: string) => {
    setOrders(prev => prev.map(order => {
      if (order.id !== orderId) return order

      const event: OrderEvent = {
        id: `e${Date.now()}`,
        type: "note_added",
        message: "Internal note updated",
        timestamp: new Date().toISOString(),
      }

      return {
        ...order,
        internalNotes: notes,
        updatedAt: new Date().toISOString(),
        timeline: [...order.timeline, event],
      }
    }))
  }

  const addTimelineEvent = (orderId: string, type: OrderEventType, message: string) => {
    setOrders(prev => prev.map(order => {
      if (order.id !== orderId) return order

      const event: OrderEvent = {
        id: `e${Date.now()}`,
        type,
        message,
        timestamp: new Date().toISOString(),
      }

      return {
        ...order,
        updatedAt: new Date().toISOString(),
        timeline: [...order.timeline, event],
      }
    }))
  }

  // Return request methods
  const getReturnRequestsForOrder = (orderId: string) => 
    returnRequests.filter(r => r.orderId === orderId)

  const getReturnRequest = (returnId: string) => 
    returnRequests.find(r => r.id === returnId)

  const createReturnRequest = (orderId: string, items: ReturnItem[], notes?: string): ReturnRequest => {
    const order = getOrder(orderId)
    if (!order) throw new Error("Order not found")

    const returnNumber = `RET-${Date.now().toString(36).toUpperCase()}`
    const newReturn: ReturnRequest = {
      id: `ret-${Date.now()}`,
      returnNumber,
      orderId,
      orderNumber: order.orderNumber,
      items,
      status: "pending",
      notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    setReturnRequests(prev => [...prev, newReturn])
    return newReturn
  }

  const updateReturnStatus = (returnId: string, status: ReturnStatus) => {
    setReturnRequests(prev => prev.map(ret => {
      if (ret.id !== returnId) return ret
      return {
        ...ret,
        status,
        updatedAt: new Date().toISOString(),
      }
    }))
  }

  return (
    <OrderStoreContext.Provider
      value={{
        orders,
        returnRequests,
        getOrder,
        getOrderByNumber,
        updatePaymentStatus,
        updateFulfillmentStatus,
        updateTrackingInfo,
        updateInternalNotes,
        addTimelineEvent,
        getReturnRequestsForOrder,
        getReturnRequest,
        createReturnRequest,
        updateReturnStatus,
      }}
    >
      {children}
    </OrderStoreContext.Provider>
  )
}

export function useOrderStore() {
  const context = useContext(OrderStoreContext)
  if (!context) {
    throw new Error("useOrderStore must be used within OrderStoreProvider")
  }
  return context
}
