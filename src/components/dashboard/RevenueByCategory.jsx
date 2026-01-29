'use client'
import { useStore } from "@/store/useStore"
import { useMemo } from "react"
import { Bar, BarChart, CartesianGrid, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export default function RevenueByCategory() {
    const products = useStore(s => s.allProducts)

    // Derive chart data from store
    const chartData = useMemo(() => {
        const map = {}

        products.forEach(p => {
            if (!map[p.category]) {
                map[p.category] = 0
            }
            map[p.category] += Number(p.price)
        })

        return Object.entries(map).map(([category, revenue]) => ({
            category,
            revenue
        }))
    }, [products])

    return (
        <div className="bg-[#001b19] max-w-5xl m-auto p-4 flex-1 border border-gray-700 rounded shadow">
            <h2 className="text-lg font-semibold mb-4">Revenue by Category</h2>

            <ResponsiveContainer width="100%" height={330}>
                <BarChart data={chartData}>
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip cursor={false} />

                    <Bar dataKey="revenue" fill="#7530d9" activeBar={<Rectangle fill="gold" stroke="purple" />} />
                    <CartesianGrid strokeDasharray="3 3" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
