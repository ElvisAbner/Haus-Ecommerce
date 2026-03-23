import { notFound } from "next/navigation"
import { products } from "@/lib/data"
import { EditProductForm } from "./edit-product-form"

export default async function EditProductPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params
  const product = products.find(p => p.id === id)

  if (!product) {
    notFound()
  }

  return <EditProductForm product={product} />
}
