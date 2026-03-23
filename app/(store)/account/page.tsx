import { Metadata } from "next"
import Link from "next/link"
import { Package, Heart, MapPin, User, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Account",
  description: "Manage your account settings and preferences.",
}

const accountLinks = [
  {
    icon: Package,
    title: "Orders",
    description: "View your order history and track shipments",
    href: "/account/orders",
  },
  {
    icon: Heart,
    title: "Wishlist",
    description: "Items you've saved for later",
    href: "/account/wishlist",
  },
  {
    icon: MapPin,
    title: "Addresses",
    description: "Manage your shipping addresses",
    href: "/account/addresses",
  },
  {
    icon: User,
    title: "Profile",
    description: "Update your personal information",
    href: "/account/profile",
  },
]

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            My Account
          </h1>
          <p className="mt-2 text-muted-foreground">
            Welcome back! Manage your account settings here.
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>

      {/* Demo notice */}
      <div className="mt-8 rounded-lg border border-dashed bg-muted/30 p-4">
        <p className="text-sm text-muted-foreground">
          <strong>Demo Mode:</strong> This is a simulated account page. In a
          production app, this would require authentication.
        </p>
      </div>

      {/* Account sections */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {accountLinks.map((link) => {
          const Icon = link.icon
          return (
            <Link
              key={link.title}
              href={link.href}
              className="group rounded-lg border bg-card p-6 transition-colors hover:bg-muted/50"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-full bg-muted p-3 transition-colors group-hover:bg-background">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium">{link.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {link.description}
                  </p>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Recent activity */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold">Recent Activity</h2>
        <div className="mt-4 rounded-lg border bg-card p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <Package className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="mt-4 font-medium">No recent orders</p>
          <p className="mt-1 text-sm text-muted-foreground">
            When you place orders, they'll appear here
          </p>
          <Button asChild className="mt-4">
            <Link href="/shop">Start Shopping</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
