"use client";

import { ToastContainer } from "react-toastify";
import Sidebar from "@/components/common/Sidebar";
import Navbar from "@/components/common/Navbar";
import { useStore } from "@/store/useStore";

export default function ClientLayout({ children }) {
  const open = useStore((s) => s.open);

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <Navbar />

      <div className="flex">
        {open && <Sidebar />}
        <main className="flex-1">{children}</main>
      </div>
    </>
  );
}
