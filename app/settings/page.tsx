"use client"
export const dynamic = "force-dynamic";

import { useStore } from "@/context/StoreContext";

export default function SettingsPage() {
  const store = useStore();

  if (!store) return <div className="p-6">Loading Settings...</div>;

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Software Settings</h1>
      <div className="space-y-4">
        <div className="p-4 border rounded-lg bg-white shadow-sm">
          <h2 className="font-semibold mb-2">Business Information</h2>
          <p className="text-sm text-gray-500">Manage your shop name, address, and contact details for invoices.</p>
          <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
            Edit Profile
          </button>
        </div>
        <div className="p-4 border rounded-lg bg-red-50 border-red-100">
          <h2 className="font-semibold text-red-700 mb-2">Danger Zone</h2>
          <p className="text-sm text-red-600">Reset all data and start fresh. This action cannot be undone.</p>
          <button className="mt-4 px-4 py-2 bg-red-600 text-white rounded text-sm hover:bg-red-700">
            Clear All Records
          </button>
        </div>
      </div>
    </div>
  );
}