"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, AlertTriangle, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { products } from "@/lib/data"
import { getStockStatus } from "@/lib/utils"

export default function AdminInventoryPage() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<"all" | "low" | "out">("all")

  const inventoryData = useMemo(() => {
    const data = products.flatMap(product => 
      product.variants.map(variant => ({
        productId: product.id,
        productName: product.name,
        productImage: product.images[0]?.url || "/placeholder.svg",
        variantId: variant.id,
        variantName: variant.name,
        sku: variant.sku,
        inventory: variant.inventory,
        price: variant.price,
        status: getStockStatus(variant.inventory),
      }))
    )

    return data.filter(item => {
      const matchesSearch = 
        item.productName.toLowerCase().includes(search.toLowerCase()) ||
        item.sku.toLowerCase().includes(search.toLowerCase())
      
      if (filter === "low") {
        return matchesSearch && item.status.status === "low-stock"
      }
      if (filter === "out") {
        return matchesSearch && item.status.status === "out-of-stock"
      }
      return matchesSearch
    })
  }, [search, filter])

  const lowStockCount = products.reduce((count, p) => 
    count + p.variants.filter(v => v.inventory > 0 && v.inventory <= 10).length, 0)
  const outOfStockCount = products.reduce((count, p) => 
    count + p.variants.filter(v => v.inventory === 0).length, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Inventory</h1>
        <p className="text-sm text-muted-foreground">
          Track and manage stock levels
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total SKUs</p>
              <p className="text-xl font-semibold">
                {products.reduce((count, p) => count + p.variants.length, 0)}
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-amber-100 p-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Low Stock</p>
              <p className="text-xl font-semibold">{lowStockCount}</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-red-100 p-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Out of Stock</p>
              <p className="text-xl font-semibold">{outOfStockCount}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by product name or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            All
          </Button>
          <Button
            variant={filter === "low" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("low")}
          >
            Low Stock
          </Button>
          <Button
            variant={filter === "out" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("out")}
          >
            Out of Stock
          </Button>
        </div>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[60px]">Image</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[100px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventoryData.map((item) => (
              <TableRow key={`${item.productId}-${item.variantId}`}>
                <TableCell>
                  <div className="relative h-10 w-10 overflow-hidden rounded bg-muted">
                    <Image
                      src={item.productImage}
                      alt={item.productName}
                      fill
                      className="object-cover"
                    />
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{item.productName}</p>
                    <p className="text-xs text-muted-foreground">{item.variantName}</p>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${
                      item.status.status === "in-stock" ? "bg-green-500" :
                      item.status.status === "low-stock" ? "bg-amber-500" : "bg-red-500"
                    }`} />
                    <span>{item.inventory} units</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={
                    item.status.status === "in-stock" ? "default" :
                    item.status.status === "low-stock" ? "secondary" : "destructive"
                  }>
                    {item.status.label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/admin/products/${item.productId}`}>
                      Edit
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
