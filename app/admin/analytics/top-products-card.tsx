"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatPrice } from "@/lib/utils"

const TOP_PRODUCTS = [
  { name: "Nordic Lounge Chair", revenue: 12950, units: 42 },
  { name: "Walnut Dining Table", revenue: 11580, units: 28 },
  { name: "Arc Floor Lamp", revenue: 8340, units: 36 },
  { name: "Glass Pendant Cluster", revenue: 7160, units: 31 },
  { name: "Sculptural Vase Set", revenue: 5820, units: 47 },
]

export function TopProductsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Products by Revenue</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {TOP_PRODUCTS.map((product, index) => (
            <div key={product.name} className="flex items-center gap-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                {index + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="truncate font-medium">{product.name}</p>
                <p className="text-sm text-muted-foreground">{product.units} units sold</p>
              </div>
              <p className="font-semibold">{formatPrice(product.revenue)}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
