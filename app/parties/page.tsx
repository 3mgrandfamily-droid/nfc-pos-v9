"use client"
export const dynamic = "force-dynamic";

import { useStore } from "@/context/StoreContext";

export default function PartiesPage() {
  const store = useStore();

  if (!store) return <div className="p-6">Loading Parties...</div>;

  const { parties = [] } = store;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Parties & Customers</h1>
      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {parties.map((party: any, idx: number) => (
              <tr key={idx}>
                <td className="px-6 py-4 font-medium">{party.name}</td>
                <td className="px-6 py-4">{party.phone || "N/A"}</td>
                <td className="px-6 py-4 text-blue-600">Rs. {party.balance || 0}</td>
              </tr>
            ))}
            {parties.length === 0 && (
              <tr><td colSpan={3} className="px-6 py-4 text-center text-gray-400">No parties found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}