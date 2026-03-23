"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Search, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { searchProducts, formatPrice } from "@/lib/data"
import type { Product } from "@/lib/types"

interface SearchModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchModal({ open, onOpenChange }: SearchModalProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Product[]>([])
  const router = useRouter()

  useEffect(() => {
    if (query.length > 1) {
      setResults(searchProducts(query).slice(0, 6))
    } else {
      setResults([])
    }
  }, [query])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        onOpenChange(true)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [onOpenChange])

  useEffect(() => {
    console.log("[v0] SearchModal: open changed to", open)
    console.log("[v0] SearchModal: body[data-scroll-locked] =", document.body.hasAttribute("data-scroll-locked"))
    console.log("[v0] SearchModal: body.style.overflow =", document.body.style.overflow || "(empty)")
  }, [open])

  const handleSelect = (product: Product) => {
    router.push(`/product/${product.slug}`)
    onOpenChange(false)
    setQuery("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
      onOpenChange(false)
      setQuery("")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 p-0 sm:max-w-xl [&>button]:hidden">
        <VisuallyHidden>
          <DialogTitle>Search products</DialogTitle>
          <DialogDescription>Search for products by name or category</DialogDescription>
        </VisuallyHidden>
        
        {/* Custom close button - always visible, top-right */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-2 z-10 h-11 w-11 rounded-full hover:bg-muted"
          onClick={() => onOpenChange(false)}
          aria-label="Close search"
        >
          <X className="h-5 w-5" />
        </Button>

        <form onSubmit={handleSubmit} className="flex items-center border-b px-4 pr-14">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="border-0 bg-transparent px-4 py-6 text-base focus-visible:ring-0 focus-visible:ring-offset-0"
            autoFocus
          />
        </form>

        {results.length > 0 && (
          <div className="max-h-[400px] overflow-y-auto p-2">
            {results.map((product) => (
              <button
                key={product.id}
                onClick={() => handleSelect(product)}
                className="flex w-full items-center gap-4 rounded-lg p-3 text-left transition-colors hover:bg-muted"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={product.images[0]?.url || ""}
                    alt={product.images[0]?.alt || product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{product.name}</p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {product.category}
                  </p>
                </div>
                <p className="font-medium">{formatPrice(product.price)}</p>
              </button>
            ))}
          </div>
        )}

        {query.length > 1 && results.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-muted-foreground">No products found for "{query}"</p>
          </div>
        )}

        {query.length <= 1 && (
          <div className="p-8 text-center">
            <p className="text-sm text-muted-foreground">
              Start typing to search products...
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
