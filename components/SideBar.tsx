"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  Receipt, 
  Settings,
  FileText,
  Truck
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/" },
  { name: "Sales / POS", icon: <ShoppingCart size={20} />, path: "/sales" },
  { name: "Purchase (Maal)", icon: <Truck size={20} />, path: "/purchase" }, // Naya Link
  { name: "Inventory", icon: <Package size={20} />, path: "/items" },
  { name: "Parties (Khata)", icon: <Users size={20} />, path: "/parties" },
  { name: "Expenses", icon: <Receipt size={20} />, path: "/expenses" },
  { name: "Reports", icon: <FileText size={20} />, path: "/reports" },
  { name: "Settings", icon: <Settings size={20} />, path: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-[#0f172a] text-slate-400 p-4 z-50 border-r border-slate-800">
      <div className="mb-10 px-4 py-2">
        <h1 className="text-2xl font-black text-white tracking-tighter">
          NFC <span className="text-blue-500">Miankhel</span>
        </h1>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Traders Suite</p>
      </div>

      <nav className="space-y-1.5">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                  : "hover:bg-slate-800/50 hover:text-slate-200"
              }`}
            >
              <span className={`${isActive ? "text-white" : "text-slate-500"}`}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-8 left-4 right-4">
        <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
          <p className="text-[10px] text-slate-500 uppercase font-black mb-1 tracking-wider">Active Branch</p>
          <p className="text-xs text-slate-200 font-bold">Kot Addu Main</p>
          <div className="mt-3 w-full h-1 bg-slate-700 rounded-full overflow-hidden">
            <div className="w-full h-full bg-blue-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
}