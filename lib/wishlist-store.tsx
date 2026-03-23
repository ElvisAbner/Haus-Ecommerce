"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface WishlistStore {
  wishlist: string[]
  isInWishlist: (productId: string) => boolean
  toggleWishlist: (productId: string) => void
  addToWishlist: (productId: string) => void
  removeFromWishlist: (productId: string) => void
  clearWishlist: () => void
}

const WishlistContext = createContext<WishlistStore | null>(null)

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("haus-wishlist")
    if (stored) {
      try {
        setWishlist(JSON.parse(stored))
      } catch {
        setWishlist([])
      }
    }
    setIsInitialized(true)
  }, [])

  // Persist wishlist to localStorage
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("haus-wishlist", JSON.stringify(wishlist))
    }
  }, [wishlist, isInitialized])

  const isInWishlist = (productId: string) => wishlist.includes(productId)

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    )
  }

  const addToWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev : [...prev, productId]
    )
  }

  const removeFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((id) => id !== productId))
  }

  const clearWishlist = () => {
    setWishlist([])
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        isInWishlist,
        toggleWishlist,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}
