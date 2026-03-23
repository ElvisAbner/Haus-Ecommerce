import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}

export function getStockStatus(inventory: number): {
  status: 'in-stock' | 'low-stock' | 'out-of-stock'
  label: string
} {
  if (inventory === 0) {
    return { status: 'out-of-stock', label: 'Out of Stock' }
  }
  if (inventory === 1) {
    return { status: 'low-stock', label: 'Last one!' }
  }
  if (inventory <= 5) {
    return { status: 'low-stock', label: `Only ${inventory} left` }
  }
  if (inventory <= 10) {
    return { status: 'low-stock', label: 'Low Stock' }
  }
  return { status: 'in-stock', label: 'In Stock' }
}

export function generateOrderNumber(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let result = 'HAUS-'
  for (let i = 0; i < 5; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}
