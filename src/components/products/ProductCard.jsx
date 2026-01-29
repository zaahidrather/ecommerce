import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";

export default function ProductForm({ name, category, price, id }) {
    const deleteProduct = useStore((s) => s.deleteProduct);
    const router = useRouter()

    return (
        <div
            key={id}
            className="border border-gray-800 rounded-xl shadow-sm hover:shadow-md transition p-4 bg-[#001b19] flex flex-col"
        >
            {/* Image Placeholder */}
            <div className="h-40 bg-[#001514] rounded-lg mb-4 flex items-center justify-center text-gray-500 text-sm">
                Image
            </div>

            {/* Product Info */}
            <h2 className="font-semibold text-[#d9dcdc] text-lg mb-1 truncate">{name}</h2>
            <p className="text-sm text-[#b4b7bc] mb-2">{category}</p>


            <div className="mt-auto flex justify-between">
                <p className="font-bold text-[#b4b7bc] text-lg">₹{price}</p>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => router.push(`/products/update/${id}`)}
                        className="cursor-pointer bg-amber-800 hover:bg-amber-600 text-grey-950 px-4 py-2 rounded-md transition-colors  focus:ring-offset-[#001514]"

                    >
                        Edit
                    </button>
                    <button
                        type="submit"
                        onClick={() => deleteProduct(id)}
                        className="cursor-pointer bg-red-700/40 hover:bg-red-700/80 text-grey-950 px-4 py-2 rounded transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}
