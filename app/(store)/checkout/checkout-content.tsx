"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ChevronLeft, Check, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { useCart } from "@/lib/cart-context"
import { formatPrice, shippingMethods } from "@/lib/data"
import { cn } from "@/lib/utils"

type CheckoutStep = "information" | "shipping" | "payment"

interface FormData {
  email: string
  firstName: string
  lastName: string
  address1: string
  address2: string
  city: string
  state: string
  zip: string
  country: string
  phone: string
  saveInfo: boolean
  shippingMethodId: string
  cardNumber: string
  cardExpiry: string
  cardCvc: string
  cardName: string
}

const initialFormData: FormData = {
  email: "",
  firstName: "",
  lastName: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  zip: "",
  country: "United States",
  phone: "",
  saveInfo: false,
  shippingMethodId: "standard",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
  cardName: "",
}

const steps: { id: CheckoutStep; name: string }[] = [
  { id: "information", name: "Information" },
  { id: "shipping", name: "Shipping" },
  { id: "payment", name: "Payment" },
]

export function CheckoutContent() {
  const router = useRouter()
  const { items, subtotal, clearCart } = useCart()
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("information")
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isProcessing, setIsProcessing] = useState(false)

  const selectedShipping = shippingMethods.find(
    (m) => m.id === formData.shippingMethodId
  )
  const shippingCost =
    subtotal >= 150 && formData.shippingMethodId === "standard"
      ? 0
      : selectedShipping?.price || 0
  const tax = subtotal * 0.08
  const total = subtotal + shippingCost + tax

  const updateFormData = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const getCurrentStepIndex = () => steps.findIndex((s) => s.id === currentStep)

  const handleContinue = () => {
    const currentIndex = getCurrentStepIndex()
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id)
    }
  }

  const handleBack = () => {
    const currentIndex = getCurrentStepIndex()
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].id)
    }
  }

  const handleSubmit = async () => {
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Generate order number
    const orderNumber = `HAUS-${Math.floor(10000 + Math.random() * 90000)}`

    // Store order in localStorage
    const order = {
      orderNumber,
      items: items.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        name: item.product.name,
        variantName: item.variant?.name || null,
        price: item.variant?.price || item.product.price,
        quantity: item.quantity,
        image: item.product.images[0]?.url,
      })),
      subtotal,
      shipping: shippingCost,
      tax,
      total,
      shippingAddress: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        address1: formData.address1,
        address2: formData.address2,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        country: formData.country,
        phone: formData.phone,
      },
      email: formData.email,
      createdAt: new Date().toISOString(),
    }

    localStorage.setItem("haus-last-order", JSON.stringify(order))
    clearCart()
    router.push("/checkout/success")
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">
          Add some items to your cart before checking out.
        </p>
        <Button asChild className="mt-6">
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-2">
      {/* Left side - Form */}
      <div className="border-r">
        <div className="mx-auto max-w-lg px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          {/* Logo */}
          <Link href="/" className="text-2xl font-semibold tracking-tight">
            HAUS
          </Link>

          {/* Breadcrumb */}
          <nav className="mt-6 flex items-center gap-2 text-sm">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (index < getCurrentStepIndex()) {
                      setCurrentStep(step.id)
                    }
                  }}
                  className={cn(
                    "transition-colors",
                    currentStep === step.id
                      ? "font-medium text-foreground"
                      : index < getCurrentStepIndex()
                        ? "text-muted-foreground hover:text-foreground cursor-pointer"
                        : "text-muted-foreground cursor-default"
                  )}
                >
                  {step.name}
                </button>
                {index < steps.length - 1 && (
                  <span className="text-muted-foreground">/</span>
                )}
              </div>
            ))}
          </nav>

          {/* Step content */}
          <div className="mt-8">
            {currentStep === "information" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold">Contact</h2>
                  <div className="mt-4">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                      placeholder="your@email.com"
                      className="mt-1.5"
                    />
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-semibold">Shipping Address</h2>
                  <div className="mt-4 grid gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) =>
                            updateFormData("firstName", e.target.value)
                          }
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) =>
                            updateFormData("lastName", e.target.value)
                          }
                          className="mt-1.5"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="address1">Address</Label>
                      <Input
                        id="address1"
                        value={formData.address1}
                        onChange={(e) =>
                          updateFormData("address1", e.target.value)
                        }
                        placeholder="Street address"
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="address2">
                        Apartment, suite, etc. (optional)
                      </Label>
                      <Input
                        id="address2"
                        value={formData.address2}
                        onChange={(e) =>
                          updateFormData("address2", e.target.value)
                        }
                        className="mt-1.5"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) =>
                            updateFormData("city", e.target.value)
                          }
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="state">State</Label>
                        <Input
                          id="state"
                          value={formData.state}
                          onChange={(e) =>
                            updateFormData("state", e.target.value)
                          }
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="zip">ZIP</Label>
                        <Input
                          id="zip"
                          value={formData.zip}
                          onChange={(e) => updateFormData("zip", e.target.value)}
                          className="mt-1.5"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => updateFormData("phone", e.target.value)}
                        placeholder="For delivery updates"
                        className="mt-1.5"
                      />
                    </div>
                    <label className="flex items-center gap-2">
                      <Checkbox
                        checked={formData.saveInfo}
                        onCheckedChange={(checked) =>
                          updateFormData("saveInfo", checked as boolean)
                        }
                      />
                      <span className="text-sm">
                        Save this information for next time
                      </span>
                    </label>
                  </div>
                </div>

                <Button onClick={handleContinue} size="lg" className="w-full">
                  Continue to Shipping
                </Button>
              </div>
            )}

            {currentStep === "shipping" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold">Shipping Method</h2>
                  <RadioGroup
                    value={formData.shippingMethodId}
                    onValueChange={(value) =>
                      updateFormData("shippingMethodId", value)
                    }
                    className="mt-4 space-y-3"
                  >
                    {shippingMethods.map((method) => {
                      const isFree =
                        method.id === "standard" && subtotal >= 150
                      return (
                        <label
                          key={method.id}
                          className={cn(
                            "flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors",
                            formData.shippingMethodId === method.id
                              ? "border-foreground bg-muted/50"
                              : "hover:bg-muted/50"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <RadioGroupItem value={method.id} />
                            <div>
                              <p className="font-medium">{method.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {method.estimatedDays}
                              </p>
                            </div>
                          </div>
                          <p className="font-medium">
                            {isFree ? (
                              <span className="text-green-600">Free</span>
                            ) : (
                              formatPrice(method.price)
                            )}
                          </p>
                        </label>
                      )
                    })}
                  </RadioGroup>
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    className="gap-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </Button>
                  <Button onClick={handleContinue} size="lg" className="flex-1">
                    Continue to Payment
                  </Button>
                </div>
              </div>
            )}

            {currentStep === "payment" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold">Payment</h2>
                  <p className="text-sm text-muted-foreground">
                    All transactions are secure and encrypted.
                  </p>

                  <div className="mt-4 rounded-lg border p-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-medium">Credit Card</span>
                      <div className="flex gap-2">
                        <div className="h-6 w-10 rounded bg-muted" />
                        <div className="h-6 w-10 rounded bg-muted" />
                        <div className="h-6 w-10 rounded bg-muted" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input
                          id="cardNumber"
                          value={formData.cardNumber}
                          onChange={(e) =>
                            updateFormData("cardNumber", e.target.value)
                          }
                          placeholder="1234 5678 9012 3456"
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cardName">Name on Card</Label>
                        <Input
                          id="cardName"
                          value={formData.cardName}
                          onChange={(e) =>
                            updateFormData("cardName", e.target.value)
                          }
                          className="mt-1.5"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="cardExpiry">Expiry</Label>
                          <Input
                            id="cardExpiry"
                            value={formData.cardExpiry}
                            onChange={(e) =>
                              updateFormData("cardExpiry", e.target.value)
                            }
                            placeholder="MM/YY"
                            className="mt-1.5"
                          />
                        </div>
                        <div>
                          <Label htmlFor="cardCvc">CVC</Label>
                          <Input
                            id="cardCvc"
                            value={formData.cardCvc}
                            onChange={(e) =>
                              updateFormData("cardCvc", e.target.value)
                            }
                            placeholder="123"
                            className="mt-1.5"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    className="gap-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    size="lg"
                    className="flex-1 gap-2"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>Processing...</>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" />
                        Pay {formatPrice(total)}
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right side - Order summary */}
      <div className="hidden bg-muted/30 lg:block">
        <div className="sticky top-0 mx-auto max-w-lg px-8 py-12">
          <h2 className="text-lg font-semibold">Order Summary</h2>

          <div className="mt-6 space-y-4">
            {items.map((item) => {
              const price = item.variant?.price || item.product.price
              return (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex gap-4"
                >
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-md bg-background">
                    <Image
                      src={
                        item.variant?.image?.url ||
                        item.product.images[0]?.url ||
                        ""
                      }
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-xs text-background">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex flex-1 justify-between">
                    <div>
                      <p className="font-medium">{item.product.name}</p>
                      {item.variant && (
                        <p className="text-sm text-muted-foreground">
                          {item.variant.name}
                        </p>
                      )}
                    </div>
                    <p className="font-medium">{formatPrice(price * item.quantity)}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-8 space-y-3 border-t pt-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>
                {shippingCost === 0 ? (
                  <span className="text-green-600">Free</span>
                ) : (
                  formatPrice(shippingCost)
                )}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Estimated Tax</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between border-t pt-3 text-lg font-semibold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
