"use client"
export const dynamic = "force-dynamic";

import { useStore } from "@/context/StoreContext";

export default function PurchasePage() {
  const store = useStore();

  if (!store) return <div className="p-6">Loading Purchases...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Stock Purchase</h1>
      <div className="p-8 border-2 border-dashed rounded-xl text-center text-gray-500">
        New purchase recording system coming soon...
      </div>
    </div>
  );
}