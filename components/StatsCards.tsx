"use client";

import React from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const StatsCards = () => {
  const { sales } = useStore();
  const totalReceivable = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);

  return (
    <div className="grid grid-cols-2 gap-4 mb-6">
      {/* Total Receivable (Using Sales for now as a proxy for money coming in) */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-slate-500 text-sm mb-1">Total Sales (Receivable)</h3>
            <div className="text-2xl font-bold text-slate-800 mb-1">
              Rs {totalReceivable.toLocaleString()}
            </div>
            <p className="text-xs text-slate-400">From {sales.length} Transactions</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
            <ArrowDown size={16} />
          </div>
        </div>
      </div>

      {/* Total Payable (Placeholder for now) */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-slate-500 text-sm mb-1">Total Payable</h3>
            <div className="text-2xl font-bold text-slate-800 mb-1">
              Rs 0
            </div>
            <p className="text-xs text-slate-400">From 0 Parties</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500">
            <ArrowUp size={16} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
