"use client";

import React from "react";
import { ChevronRight } from "lucide-react";

const MostUsedReports = () => {
  const reports = [
    { label: "Sale Report" },
    { label: "All Transactions" },
    { label: "Daybook Report" },
    { label: "Party Statement" },
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mt-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-slate-500 text-sm">Most Used Reports</h3>
        <span className="text-xs text-blue-500 cursor-pointer hover:underline">View All</span>
      </div>
      <div className="flex items-center gap-4 overflow-x-auto">
        {reports.map((report, index) => (
          <div
            key={index}
            className="flex-1 min-w-[150px] bg-slate-50 p-3 rounded border border-slate-100 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors"
          >
            <span className="text-xs font-medium text-slate-600">{report.label}</span>
            <ChevronRight size={14} className="text-slate-400" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MostUsedReports;
