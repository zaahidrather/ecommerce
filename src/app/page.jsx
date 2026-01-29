'use client'
import OrdersByStatus from "@/components/dashboard/OrderByStatus";
import RevenueByCategory from "@/components/dashboard/RevenueByCategory";
import { useStore } from "@/store/useStore";
import { useEffect } from "react";

export default function Home() {
  const fetchAllProducts = useStore(s => s.fetchAllProducts)
  const fetchAllOrders = useStore(s => s.fetchAllOrders)

  useEffect(() => {
    fetchAllProducts()
    fetchAllOrders()
  }, [fetchAllProducts, fetchAllOrders])

  // Auto-Refresh (Simulate Real-Time)
  // useEffect(() => {
  //   fetchAllProducts()
  //   fetchAllOrders()

  //   const interval = setInterval(() => {
  //     fetchAllProducts()
  //     fetchAllOrders()
  //   }, 5000)

  //   return () => clearInterval(interval)
  // }, [fetchAllProducts, fetchAllOrders])


  return <>
    <div className="w-full flex h-screen bg-[#001514] px-12  mx-auto">
      <h1 className="text-2xl ">Dashboard</h1>
      <RevenueByCategory />
      <OrdersByStatus />
    </div>
  </>
}
