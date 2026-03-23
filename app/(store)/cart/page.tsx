import { Metadata } from "next"
import { CartContent } from "./cart-content"

export const metadata: Metadata = {
  title: "Cart",
  description: "View and manage your shopping cart.",
}

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Shopping Cart
      </h1>
      <CartContent />
    </div>
  )
}
