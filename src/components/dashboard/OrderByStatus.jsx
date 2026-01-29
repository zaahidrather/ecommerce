"use client"
import { useMemo } from "react"
import { useStore } from "@/store/useStore"
import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from "recharts"

const COLORS = ["#facc15", "#3b82f6", "#f97316", "#22c55e"]

export default function OrdersByStatus() {
    const orders = useStore(s => s.allOrders)

    const chartData = useMemo(() => {
        const map = {}

        orders.forEach(order => {
            if (!map[order.status]) {
                map[order.status] = 0
            }
            map[order.status]++
        })

        return Object.entries(map).map(([status, count]) => ({
            status,
            count
        }))
    }, [orders])

    return (
        <div className="bg-[#001b19] flex-1 max-w-5xl  m-auto p-4 border border-gray-700 rounded shadow">
            <h2 className="text-lg font-semibold mb-4">Orders by Status</h2>

            <ResponsiveContainer width="100%" height={330}>
                <PieChart>
                    <Pie
                        data={chartData}
                        dataKey="count"
                        nameKey="status"
                        outerRadius={100}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={index} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}
