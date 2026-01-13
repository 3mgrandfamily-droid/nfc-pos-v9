"use client";

import React from "react";
import { Plus } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const RightPanel = () => {
  const { items, sales } = useStore();

  const stockValue = items.reduce((sum, item) => sum + item.price * item.stock, 0);
  const cashInHand = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
  const lowStockItems = items.filter(item => item.stock < 10);

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Purchases */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-slate-500 text-sm">Purchases</h3>
          <span className="text-[10px] text-slate-400">This Month</span>
        </div>
        <div className="text-lg font-semibold text-slate-800">Rs 0</div>
      </div>

      {/* Expenses */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-slate-500 text-sm">Expenses</h3>
          <span className="text-[10px] text-slate-400">This Month</span>
        </div>
        <div className="text-lg font-semibold text-slate-800">Rs 0</div>
      </div>

      {/* Stock Value */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-slate-500 text-sm">Stock Value</h3>
          <span className="text-[10px] text-slate-400">As of Now</span>
        </div>
        <div className="text-lg font-semibold text-slate-800">Rs {stockValue.toLocaleString()}</div>
      </div>

      {/* Cash In Hand */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-slate-500 text-sm">Cash In hand</h3>
          <span className="text-[10px] text-slate-400">As of Now</span>
        </div>
        <div className="text-lg font-semibold text-slate-800">Rs {cashInHand.toLocaleString()}</div>
      </div>

      {/* Total Bank Balance */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-slate-500 text-sm">Total Bank Balance</h3>
          <span className="text-[10px] text-slate-400">As of Now</span>
        </div>
        <div className="text-lg font-semibold text-slate-800">Rs 0</div>
      </div>

      {/* Low Stock Items */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex-1">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-slate-500 text-sm">Low Stocks Items</h3>
          <span className="text-[10px] text-slate-400">As of Now</span>
        </div>
        <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2">
          {lowStockItems.length > 0 ? (
            lowStockItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-xs">
                <span className="text-slate-600 truncate max-w-[150px]">{item.name}</span>
                <span className="text-red-500 font-medium">{item.stock}</span>
              </div>
            ))
          ) : (
            <div className="text-xs text-green-500 text-center py-2">All stocks healthy!</div>
          )}
        </div>
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-slate-400 cursor-pointer hover:text-slate-600">
          <span className="text-xs">Add Widget of Your Choice</span>
          <Plus size={14} />
        </div>
      </div>
    </div>
  );
};

export default RightPanel;
