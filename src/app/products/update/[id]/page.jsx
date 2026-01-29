'use client'
import UpdateProductForm from "@/components/products/UpdateProductForm"
import { useParams } from "next/navigation"

export default function Page() {
    const { id } = useParams();
    const productId = Number(id)

    return (
        <div className="bg-[#001514] min-h-screen h-full px-12 w-full  mx-auto">
            <h1 className="text-2xl mb-8">Update Product</h1>
            <UpdateProductForm id={productId} />
        </div>
    )
}
