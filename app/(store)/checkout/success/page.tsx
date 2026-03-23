import { Metadata } from "next"
import { SuccessContent } from "./success-content"

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Thank you for your order.",
}

export default function SuccessPage() {
  return <SuccessContent />
}
