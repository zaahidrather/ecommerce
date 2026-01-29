'use client'
import { useStore } from "@/store/useStore"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Sidebar() {
    const pathname = usePathname()
    const setOpen = useStore(s => s.setOpen)

    const menuItems = [
        { id: "dashboard", label: "Dashboard", path: "/" },
        { id: "products", label: "Products", path: "/products" },
        { id: "orders", label: "Orders", path: "/orders" },
    ]

    return (
        <aside className="w-64  min-h-screen bg-[#001b19] text-white p-4">
            <div className="flex justify-between items-center ">

                <h1 className="text-xl mb-8 font-semibold ">E-commerce</h1>

            </div>

            <nav className="flex flex-col gap-2">
                {menuItems.map((item) => (
                    <Link
                        href={item.path}
                        onClick={() => setOpen(false)}
                        key={item.id}
                        className={`text-left px-4 py-2 rounded-md transition-colors
                      ${pathname == item.path
                                ? "bg-[#003d3a]"
                                : "hover:bg-[#80b0ad] text-slate-300"
                            }`}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
        </aside>
    )
}
