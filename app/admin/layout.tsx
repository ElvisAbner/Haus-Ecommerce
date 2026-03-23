import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"
import { OrderStoreProvider } from "@/lib/order-store"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <OrderStoreProvider>
      <div className="flex min-h-screen bg-muted/30">
        <AdminSidebar />
        <div className="flex flex-1 flex-col lg:pl-64">
          <AdminHeader />
          <main className="flex-1 p-4 lg:p-6">{children}</main>
        </div>
      </div>
    </OrderStoreProvider>
  )
}
