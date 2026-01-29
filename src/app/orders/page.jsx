"use client";

import { useEffect, useRef } from "react";
import { useStore } from "@/store/useStore";
import { useShallow } from "zustand/shallow";
import OrdersPagination from "@/components/orders/OrdersPagination";

export default function OrdersPage() {
    const isInitialMount = useRef(true);

    // STATE
    const {
        orders,
        orderSearch,
        orderStatus,
        orderPage,
        loadingOrders,
    } = useStore(
        useShallow((s) => ({
            orders: s.orders,
            orderSearch: s.orderSearch,
            orderStatus: s.orderStatus,
            orderPage: s.orderPage,
            loadingOrders: s.loadingOrders,
        }))
    );

    // ACTIONS
    const fetchOrders = useStore((s) => s.fetchOrders);
    const setOrderSearch = useStore((s) => s.setOrderSearch);
    const setOrderStatus = useStore((s) => s.setOrderStatus);
    const updateOrderStatus = useStore((s) => s.updateOrderStatus);

    // Initial load
    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    // Debounced fetching
    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        const t = setTimeout(() => {
            fetchOrders();
        }, 500);

        return () => clearTimeout(t);
    }, [orderSearch, orderStatus, orderPage, fetchOrders]);

    return (
        <div className="bg-[#001514] min-h-screen py-6  h-full px-12 w-full  mx-auto">
            <h1 className="text-2xl mb-4">Orders</h1>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm border border-[#0f2a29]">
                    <thead className="bg-[#003d3a] text-left">
                        <tr>
                            <th className="p-3">Order ID</th>
                            <th className="p-3">User</th>
                            <th className="p-3">Product</th>
                            <th className="p-3">Date</th>
                            <th className="p-3">Total</th>
                            <th className="p-3">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loadingOrders && (
                            <tr>
                                <td colSpan="6" className="p-4 text-center">
                                    Loading...
                                </td>
                            </tr>
                        )}

                        {!loadingOrders && orders.length === 0 && (
                            <tr>
                                <td colSpan="6" className="p-4 text-center">
                                    No orders found
                                </td>
                            </tr>
                        )}

                        {!loadingOrders &&
                            orders.map((order) => (
                                <tr key={order.id} className="border-t border-[#0f2a29]">
                                    <td className="p-3">{order.id}</td>
                                    <td className="p-3">{order.userId}</td>
                                    <td className="p-3">{order.productId}</td>
                                    <td className="p-3">
                                        {new Date(order.date).toLocaleDateString()}
                                    </td>
                                    <td className="p-3">${order.total}</td>
                                    <td className="p-3">
                                        <select
                                            className="bg-[#002b29] px-2 py-1 rounded"
                                            value={order.status}
                                            onChange={(e) =>
                                                updateOrderStatus(order.id, e.target.value)
                                            }
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="delivered">Delivered</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>

            <OrdersPagination />
        </div>
    );
}
