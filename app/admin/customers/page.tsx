"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, Eye } from "lucide-react"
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
import { customers } from "@/lib/data"
import { formatPrice } from "@/lib/utils"

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("")
  const [sortBy, setSortBy] = useState<"spent" | "orders" | "date">("date")

  const filteredCustomers = useMemo(() => {
    const filtered = customers.filter((customer) => {
      const fullName = `${customer.firstName} ${customer.lastName}`.toLowerCase()
      return (
        fullName.includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase())
      )
    })

    return filtered.sort((a, b) => {
      if (sortBy === "spent") return b.totalSpent - a.totalSpent
      if (sortBy === "orders") return b.totalOrders - a.totalOrders
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  }, [search, sortBy])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
        <p className="text-sm text-muted-foreground">
          View and manage customer information
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={sortBy === "date" ? "default" : "outline"}
            size="sm"
            onClick={() => setSortBy("date")}
          >
            Recent
          </Button>
          <Button
            variant={sortBy === "spent" ? "default" : "outline"}
            size="sm"
            onClick={() => setSortBy("spent")}
          >
            Top Spenders
          </Button>
          <Button
            variant={sortBy === "orders" ? "default" : "outline"}
            size="sm"
            onClick={() => setSortBy("orders")}
          >
            Most Orders
          </Button>
        </div>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Total Orders</TableHead>
              <TableHead>Total Spent</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCustomers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted font-medium">
                      {customer.firstName[0]}{customer.lastName[0]}
                    </div>
                    <div>
                      <p className="font-medium">{customer.firstName} {customer.lastName}</p>
                      <p className="text-sm text-muted-foreground">{customer.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{customer.totalOrders} orders</TableCell>
                <TableCell>{formatPrice(customer.totalSpent)}</TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(customer.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" asChild>
                    <Link href={`/admin/customers/${customer.id}`}>
                      <Eye className="h-4 w-4" />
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
