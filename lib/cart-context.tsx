"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import type { CartItem, Product, Variant } from "./types"
import { getProductById } from "./data"

interface CartContextType {
  items: CartItem[]
  addItem: (product: Product, variant?: Variant | null, quantity?: number) => void
  removeItem: (productId: string, variantId: string | null) => void
  updateQuantity: (productId: string, variantId: string | null, quantity: number) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const CART_STORAGE_KEY = "haus-cart"

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)
  const pathname = usePathname()

  // Close cart drawer on route change
  useEffect(() => {
    console.log("[v0] CartProvider: pathname changed to", pathname)
    console.log("[v0] CartProvider: isOpen before close =", isOpen)
    setIsOpen(false)
    document.body.style.pointerEvents = ""
    // Log body state after a tick (after React flushes the state update)
    setTimeout(() => {
      console.log("[v0] CartProvider: body.style.pointerEvents =", document.body.style.pointerEvents || "(empty)")
      console.log("[v0] CartProvider: body.style.overflow =", document.body.style.overflow || "(empty)")
      console.log("[v0] CartProvider: computed overflow =", getComputedStyle(document.body).overflow)
      console.log("[v0] CartProvider: [data-scroll-locked] on body =", document.body.hasAttribute("data-scroll-locked"))
      const overlays = document.querySelectorAll("[data-radix-dialog-overlay], [data-radix-popper-content-wrapper], [data-radix-scroll-area-viewport]")
      console.log("[v0] CartProvider: visible Radix overlays in DOM =", overlays.length)
    }, 100)
  }, [pathname])

  // Load cart from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(CART_STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as { productId: string; variantId: string | null; quantity: number }[]
        const loadedItems: CartItem[] = []
        for (const item of parsed) {
          const product = getProductById(item.productId)
          if (product) {
            const variant = item.variantId
              ? product.variants.find((v) => v.id === item.variantId) || null
              : null
            loadedItems.push({
              productId: item.productId,
              variantId: item.variantId,
              quantity: item.quantity,
              product,
              variant,
            })
          }
        }
        setItems(loadedItems)
      } catch {
        // Invalid stored data, ignore
      }
    }
    setIsInitialized(true)
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isInitialized) {
      const toStore = items.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
      }))
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(toStore))
    }
  }, [items, isInitialized])

  const addItem = (product: Product, variant?: Variant | null, quantity = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === (variant?.id || null)
      )
      if (existingIndex > -1) {
        const updated = [...prev]
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        }
        return updated
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant?.id || null,
          quantity,
          product,
          variant: variant || null,
        },
      ]
    })
    setIsOpen(true)
  }

  const removeItem = (productId: string, variantId: string | null) => {
    setItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    )
  }

  const updateQuantity = (productId: string, variantId: string | null, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, variantId)
      return
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity }
          : item
      )
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const subtotal = items.reduce((sum, item) => {
    const price = item.variant?.price || item.product.price
    return sum + price * item.quantity
  }, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
