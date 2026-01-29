"use client"

import { useStore } from "@/store/useStore"
import { useShallow } from "zustand/shallow"

export default function ProductPagination() {
    const {
        productPage,
        productTotal,
        productLimit,
        setProductPage,
        loadingProducts,
    } = useStore(
        useShallow((s) => ({
            productPage: s.productPage,
            productTotal: s.productTotal,
            productLimit: s.productLimit,
            setProductPage: s.setProductPage,
            loadingProducts: s.loadingProducts,
        }))
    )

    const totalPages = Math.ceil(productTotal / productLimit)

    if (totalPages <= 1) return null

    return (
        <div className="flex justify-center items-center gap-2 py-8">
            {/* Prev */}
            <button
                disabled={productPage === 1 || loadingProducts}
                onClick={() => setProductPage(productPage - 1)}
                className="cursor-pointer px-3 py-1 rounded bg-[#003d3a] disabled:opacity-40"
            >
                Prev
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                    key={page}
                    disabled={loadingProducts}
                    onClick={() => setProductPage(page)}
                    className={`cursor-pointer px-3 py-1 rounded ${page === productPage
                        ? "bg-green-700 text-white"
                        : "bg-[#003d3a]"
                        }`}
                >
                    {page}
                </button>
            ))}

            {/* Next */}
            <button
                disabled={productPage === totalPages || loadingProducts}
                onClick={() => setProductPage(productPage + 1)}
                className="px-3 cursor-pointer py-1 rounded bg-[#003d3a] disabled:opacity-40"
            >
                Next
            </button>
        </div>
    )
}
