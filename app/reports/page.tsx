"use client"
export const dynamic = "force-dynamic";

import { useStore } from "@/context/StoreContext";

export default function ReportsPage() {
  const store = useStore();

  if (!store) return <div className="p-6">Loading Reports...</div>;

  const { sales = [], expenses = [] } = store;

  const totalSales = sales.reduce((sum: number, s: any) => sum + (Number(s.amount) || 0), 0);
  const totalExpenses = expenses.reduce((sum: number, e: any) => sum + (Number(e.amount) || 0), 0);
  const profit = totalSales - totalExpenses;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Financial Reports</h1>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="p-6 bg-green-50 border border-green-200 rounded-xl">
          <p className="text-sm text-green-600 font-medium">Total Revenue</p>
          <p className="text-2xl font-bold text-green-700">Rs. {totalSales}</p>
        </div>
        <div className="p-6 bg-red-50 border border-red-200 rounded-xl">
          <p className="text-sm text-red-600 font-medium">Total Expenses</p>
          <p className="text-2xl font-bold text-red-700">Rs. {totalExpenses}</p>
        </div>
        <div className="p-6 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-sm text-blue-600 font-medium">Net Profit</p>
          <p className="text-2xl font-bold text-blue-700">Rs. {profit}</p>
        </div>
      </div>
    </div>
  );
}