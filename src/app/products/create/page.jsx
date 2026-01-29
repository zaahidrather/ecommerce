'use client'

import AddProductForm from "@/components/products/AddProductForm"


export default function page() {

    return (
        <div className="bg-[#001514] min-h-screen h-full px-12 w-full  mx-auto">
            <h1 className="text-3xl font-bold mb-8">Create Product</h1>
            <AddProductForm />
        </div>
    )
}
