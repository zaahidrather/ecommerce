"use client";

import { useStore } from "@/store/useStore";
import { useShallow } from "zustand/shallow";

export default function OrdersPagination() {
    const { orderPage, orderLimit, totalOrders } = useStore(
        useShallow((s) => ({
            orderPage: s.orderPage,
            orderLimit: s.orderLimit,
            totalOrders: s.totalOrders,
        }))
    );

    const setOrderPage = useStore((s) => s.setOrderPage);

    const totalPages = Math.ceil(totalOrders / orderLimit);

    if (totalPages <= 1) return null;

    return (
        <div className="flex justify-center items-center gap-2 mt-6">
            <button
                disabled={orderPage === 1}
                onClick={() => setOrderPage(orderPage - 1)}
                className="px-3 py-1 bg-[#002b29] rounded disabled:opacity-40"
            >
                Prev
            </button>

            <span className="text-sm">
                Page {orderPage} of {totalPages}
            </span>

            <button
                disabled={orderPage === totalPages}
                onClick={() => setOrderPage(orderPage + 1)}
                className="px-3 py-1 bg-[#002b29] rounded disabled:opacity-40"
            >
                Next
            </button>
        </div>
    );
}
