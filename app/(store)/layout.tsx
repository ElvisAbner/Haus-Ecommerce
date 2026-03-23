import { CartProvider } from "@/lib/cart-context"
import { OrderStoreProvider } from "@/lib/order-store"
import { AccountProvider } from "@/lib/account-store"
import { WishlistProvider } from "@/lib/wishlist-store"
import { Navbar } from "@/components/store/navbar"
import { Footer } from "@/components/store/footer"

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <WishlistProvider>
      <AccountProvider>
        <OrderStoreProvider>
          <CartProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </CartProvider>
        </OrderStoreProvider>
      </AccountProvider>
    </WishlistProvider>
  )
}
