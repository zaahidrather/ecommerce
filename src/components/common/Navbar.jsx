
import { useStore } from "@/store/useStore";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const open = useStore(s => s.open)
    const setOpen = useStore(s => s.setOpen)

    return (
        <nav className="bg-[#001b19] fixed top-0 left-0 z-39 flex h-14 w-full">
            <button
                onClick={() => setOpen(!open)}
                className="text-text flex justify-center items-center h-14 w-16.75 cursor-pointer"
                title={open ? 'Collapse Menu' : 'Expand Menu'}
            >
                {open ? (
                    <X
                        size={25}
                        className="text-text hover:text-primary h-[25px] w-[25px]"
                    />
                ) : (
                    <Menu
                        size={25}
                        className="text-text hover:text-primary h-[25px] w-[25px]"
                    />
                )}
            </button>
        </nav>
    )
}
