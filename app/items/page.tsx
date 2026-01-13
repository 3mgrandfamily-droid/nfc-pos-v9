"use client"
export const dynamic = "force-dynamic";

import { useStore } from "@/context/StoreContext";

export default function ItemsPage() {
  const store = useStore();

  if (!store) return <div className="p-6">Loading Items...</div>;

  const { items = [] } = store;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Stock Items</h1>
      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {items.map((item: any, idx: number) => (
              <tr key={idx}>
                <td className="px-6 py-4">{item.name}</td>
                <td className="px-6 py-4">{item.stock}</td>
                <td className="px-6 py-4">Rs. {item.price}</td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={3} className="px-6 py-4 text-center text-gray-400">No items found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}