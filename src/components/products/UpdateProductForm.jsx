import { useStore } from "@/store/useStore"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"

export default function UpdateProductForm({ id }) {
    const fetchProductById = useStore(s => s.fetchProductById)
    const selectedProduct = useStore(s => s.selectedProduct)
    const updateProduct = useStore((s) => s.updateProduct)
    const productActionStatus = useStore(s => s.productActionStatus)
    const productActionMessage = useStore(s => s.productActionMessage)
    const clearStatus = useStore(s => s.clearProductActionStatus)

    const [name, setName] = useState("")
    const [category, setCategory] = useState("")
    const [price, setPrice] = useState("")
    const [isInitialized, setIsInitialized] = useState(false)

    const router = useRouter()

    const handleSubmit = async (e) => {
        e.preventDefault()
        const result = await updateProduct(id, {
            ...selectedProduct, name, category, price
        })
        if (result.success) {
            router.push('/products')
        }
    }

    // Fetch existing data of product 
    useEffect(() => {
        fetchProductById(id);
    }, [fetchProductById, id])

    if (selectedProduct && !isInitialized) {
        setName(selectedProduct.name || "")
        setCategory(selectedProduct.category || "")
        setPrice(String(selectedProduct.price ?? ""))
        setIsInitialized(true)
    }


    // Toast
    useEffect(() => {
        if (!productActionStatus) return
        if (productActionStatus === "success") toast.success(productActionMessage)
        if (productActionStatus === "error") toast.error(productActionMessage)
        clearStatus()

    }, [productActionStatus, productActionMessage, clearStatus])

    return (
        <>
            <form onSubmit={handleSubmit} className="space-y-4 p-4 max-w-5xl mx-auto border border-[#00504d] rounded">
                <div>
                    <label className="block text-sm font-medium">Product Name</label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="border border-[#00504d] p-2 w-full"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium">Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="border border-[#00504d] p-2 w-full"
                        required
                    >
                        <option className="bg-[#001514]" value="">Select category</option>
                        <option className="bg-[#001514]" value="Electronics">Electronics</option>
                        <option className="bg-[#001514]" value="Clothing">Clothing</option>
                        <option className="bg-[#001514]" value="Books">Books</option>
                        <option className="bg-[#001514]" value="Home">Home</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium">Price ($)</label>
                    <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="border border-[#00504d] p-2 w-full"
                        required
                        min="0"
                        step="0.01"
                    />
                </div>
                <button
                    type="submit"
                    className="cursor-pointer bg-black text-white px-4 py-2 rounded"
                >
                    {productActionStatus == 'pending' ? "Updating Product" : "Update Product"}
                </button>
            </form>
        </>
    )
}
