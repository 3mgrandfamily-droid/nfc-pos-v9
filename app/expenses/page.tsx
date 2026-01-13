"use client"
export const dynamic = "force-dynamic";

import { useStore } from "@/context/StoreContext";

export default function ExpensesPage() {
  const store = useStore();

  if (!store) return <div className="p-6">Loading Expenses...</div>;

  const { expenses = [] } = store;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Expenses</h1>
      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {expenses.map((ex: any, idx: number) => (
              <tr key={idx}>
                <td className="px-6 py-4">{ex.category}</td>
                <td className="px-6 py-4">Rs. {ex.amount}</td>
              </tr>
            ))}
            {expenses.length === 0 && (
              <tr><td colSpan={2} className="px-6 py-4 text-center text-gray-400">No expenses recorded</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}