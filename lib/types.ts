export interface Product {
  id: string
  slug: string
  name: string
  description: string
  shortDescription: string
  price: number
  compareAtPrice: number | null
  currency: "USD"
  category: Category
  tags: string[]
  images: ProductImage[]
  variants: Variant[]
  inventory: number
  metadata: {
    material: string
    dimensions: string
    weight: string
    careInstructions: string
  }
  status: "active" | "draft" | "archived"
  isFeatured: boolean
  createdAt: string
  updatedAt: string
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  position: number
}

export interface Variant {
  id: string
  name: string
  options: { color?: string; size?: string; material?: string }
  price: number
  compareAtPrice: number | null
  sku: string
  inventory: number
  image: ProductImage | null
}

export type Category = "furniture" | "lighting" | "decor" | "kitchen" | "outdoor"

export interface CartItem {
  productId: string
  variantId: string | null
  quantity: number
  product: Product
  variant: Variant | null
}

// Payment status types
export type PaymentStatus = "pending" | "paid" | "refunded"

// Fulfillment status types - detailed shipping workflow
export type FulfillmentStatus = 
  | "unfulfilled"
  | "processing"
  | "packed"
  | "shipped"
  | "in_transit"
  | "out_for_delivery"
  | "delivered"
  | "fulfilled"
  | "cancelled"

export interface Order {
  id: string
  orderNumber: string
  customer: Customer
  items: OrderItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  status: "pending" | "paid" | "fulfilled" | "cancelled" // Legacy status for backwards compatibility
  paymentStatus: PaymentStatus
  fulfillmentStatus: FulfillmentStatus
  shippingAddress: Address
  shippingMethod: ShippingMethod
  trackingNumber?: string
  carrier?: string
  internalNotes?: string
  createdAt: string
  updatedAt: string
  timeline: OrderEvent[]
}

export interface OrderItem {
  productId: string
  variantId: string | null
  name: string
  variantName: string | null
  price: number
  quantity: number
  image: string
}

export type OrderEventType = 
  | "placed"
  | "paid"
  | "refunded"
  | "processing"
  | "packed"
  | "shipped"
  | "in_transit"
  | "out_for_delivery"
  | "delivered"
  | "fulfilled"
  | "cancelled"
  | "note_added"

export interface OrderEvent {
  id: string
  type: OrderEventType
  message: string
  timestamp: string
}

export interface Customer {
  id: string
  email: string
  firstName: string
  lastName: string
  phone: string
  totalOrders: number
  totalSpent: number
  createdAt: string
  orders?: Order[]
  addresses?: Address[]
}

export interface Address {
  firstName: string
  lastName: string
  address1: string
  address2?: string
  city: string
  state: string
  zip: string
  country: string
  phone: string
}

export interface ShippingMethod {
  id: string
  name: string
  description: string
  price: number
  estimatedDays: string
}

// Return request types
export type ReturnReason = 
  | "wrong_size"
  | "damaged_item"
  | "changed_mind"
  | "incorrect_item"
  | "defective"
  | "other"

export type ReturnStatus = "pending" | "approved" | "rejected" | "completed"

export interface ReturnItem {
  productId: string
  variantId: string | null
  name: string
  variantName: string | null
  quantity: number
  reason: ReturnReason
  image: string
}

export interface ReturnRequest {
  id: string
  returnNumber: string
  orderId: string
  orderNumber: string
  items: ReturnItem[]
  status: ReturnStatus
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface Collection {
  id: string
  slug: string
  name: string
  description: string
  image: string
}

export type StockStatus = "in-stock" | "low-stock" | "out-of-stock"

export function getStockStatus(inventory: number): StockStatus {
  if (inventory === 0) return "out-of-stock"
  if (inventory <= 10) return "low-stock"
  return "in-stock"
}

export function getStockMessage(inventory: number): string {
  if (inventory === 0) return "Out of Stock"
  if (inventory === 1) return "Last one!"
  if (inventory <= 5) return `Only ${inventory} left in stock`
  if (inventory <= 10) return "Low Stock"
  return "In Stock"
}
