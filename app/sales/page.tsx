"use client"
export const dynamic = "force-dynamic";

import { useStore } from "@/context/StoreContext";

export default function SalesPage() {
  const store = useStore();

  if (!store) return <div className="p-6">Loading Sales...</div>;

  const { sales = [] } = store;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Sales Records</h1>
      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sales.map((sale: any, idx: number) => (
              <tr key={idx}>
                <td className="px-6 py-4">{sale.date}</td>
                <td className="px-6 py-4">{sale.customerName}</td>
                <td className="px-6 py-4">Rs. {sale.amount}</td>
              </tr>
            ))}
            {sales.length === 0 && (
              <tr><td colSpan={3} className="px-6 py-4 text-center text-gray-400">No sales recorded yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}