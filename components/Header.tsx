"use client";

import React from "react";
import Link from "next/link";
import { Search, Plus, Bell, MoreVertical } from "lucide-react";

const Header = () => {
  return (
    <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
      {/* Search */}
      <div className="flex items-center gap-3 w-96">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search Transactions"
          className="w-full text-sm outline-none text-slate-600 placeholder:text-slate-400"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <Link href="/sales">
          <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors">
            <Plus size={16} />
            Add Sale
          </button>
        </Link>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors">
          <Plus size={16} />
          Add Purchase
        </button>
        
        <div className="w-px h-6 bg-slate-200 mx-2"></div>
        
        <button className="text-slate-400 hover:text-slate-600">
          <Plus size={20} />
        </button>
        <button className="text-slate-400 hover:text-slate-600">
          <Bell size={20} />
        </button>
        <button className="text-slate-400 hover:text-slate-600">
          <MoreVertical size={20} />
        </button>
      </div>
    </div>
  );
};

export default Header;
