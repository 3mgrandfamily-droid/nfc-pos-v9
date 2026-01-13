"use client";

import React from "react";
import { X, Printer } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  saleData: any;
  type: "thermal" | "a4";
}

export default function InvoiceModal({ isOpen, onClose, saleData, type }: Props) {
  if (!isOpen || !saleData) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4 print:p-0 print:bg-white">
      <div className={`bg-white rounded-xl shadow-2xl flex flex-col print:shadow-none print:w-full ${type === 'thermal' ? 'w-[350px]' : 'w-[800px] h-[90vh] overflow-y-auto'}`}>
        
        {/* Buttons - Print mein hide honge */}
        <div className="p-4 border-b flex justify-between items-center print:hidden">
          <h2 className="font-bold text-slate-700">{type === 'thermal' ? '80mm Bill' : 'A4 Invoice'}</h2>
          <div className="flex gap-2">
            <button onClick={handlePrint} className="bg-blue-600 text-white px-3 py-1.5 rounded flex items-center gap-2 text-sm">
              <Printer size={16} /> Print
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* PRINTABLE AREA */}
        <div id="printable-bill" className={`p-6 bg-white text-black font-sans ${type === 'thermal' ? 'w-[80mm] text-[12px]' : 'w-full'}`}>
          
          {/* Header */}
          <div className="text-center mb-4">
            <h1 className="text-xl font-bold uppercase">NFC Miankhel Traders</h1>
            <p className="text-sm">Main Bazaar, Kot Addu</p>
            <p className="text-sm">Contact: 0300-1234567</p>
            <div className="border-b-2 border-dotted my-2 border-black"></div>
            <p className="text-sm font-bold">SALE INVOICE</p>
          </div>

          {/* Info */}
          <div className="flex justify-between text-[11px] mb-2">
            <span>Bill No: {saleData.id.slice(0, 8)}</span>
            <span>Date: {new Date(saleData.date).toLocaleDateString()}</span>
          </div>

          {/* Table */}
          <table className="w-full text-left mb-4 border-collapse">
            <thead>
              <tr className="border-b border-black">
                <th className="py-1">Item</th>
                <th className="py-1 text-center">Qty</th>
                <th className="py-1 text-right">Price</th>
                <th className="py-1 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {saleData.items.map((item: any, i: number) => (
                <tr key={i} className="border-b border-dotted border-slate-300">
                  <td className="py-2">{item.name}</td>
                  <td className="py-2 text-center">{item.quantity}</td>
                  <td className="py-2 text-right">{item.price}</td>
                  <td className="py-2 text-right font-bold">{item.total}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Summary */}
          <div className="border-t-2 border-black pt-2">
            <div className="flex justify-between font-bold text-lg">
              <span>Grand Total:</span>
              <span>Rs {saleData.totalAmount}</span>
            </div>
          </div>

          <div className="text-center mt-6 italic text-[10px]">
            <p>Thank you for your business!</p>
            <p>Software by NFC Suite</p>
          </div>
        </div>
      </div>

      {/* CSS for printing */}
      <style jsx global>{`
        @media print {
          body * { visibility: hidden; }
          #printable-bill, #printable-bill * { visibility: visible; }
          #printable-bill { position: absolute; left: 0; top: 0; }
          @page { margin: 0; }
        }
      `}</style>
    </div>
  );
}