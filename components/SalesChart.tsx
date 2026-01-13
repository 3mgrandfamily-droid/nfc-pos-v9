"use client";

import React, { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useStore } from "@/context/StoreContext";

const SalesChart = () => {
  const { sales } = useStore();

  const data = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
      
      const daySales = sales.filter(s => {
        const sd = new Date(s.date);
        return sd.getDate() === d.getDate() && 
               sd.getMonth() === d.getMonth() && 
               sd.getFullYear() === d.getFullYear();
      });
      
      const total = daySales.reduce((sum, s) => sum + s.totalAmount, 0);
      days.push({ name: dateStr, value: total });
    }
    return days;
  }, [sales]);

  const totalSale = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 h-full flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-slate-500 text-sm mb-1">Total Sale</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-800">Rs {totalSale.toLocaleString()}</span>
            <span className="text-xs text-green-500 bg-green-50 px-1.5 py-0.5 rounded">
              Live Updates
            </span>
          </div>
        </div>
        <select className="text-xs border border-slate-200 rounded px-2 py-1 text-slate-600 bg-slate-50 outline-none">
          <option>This Month</option>
          <option>Last Month</option>
        </select>
      </div>

      <div className="flex-1 w-full min-h-[300px]">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: "#94a3b8" }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: "#94a3b8" }}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip
                contentStyle={{
                  background: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "4px",
                }}
                labelStyle={{ color: "#64748b" }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#6366f1"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400 text-sm">
            No sales data available yet. Start selling!
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesChart;
