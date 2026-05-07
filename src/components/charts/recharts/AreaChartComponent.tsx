"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", sales: 180, revenue: 40 },
  { name: "Feb", sales: 190, revenue: 30 },
  { name: "Mar", sales: 170, revenue: 50 },
  { name: "Apr", sales: 160, revenue: 40 },
  { name: "May", sales: 175, revenue: 55 },
  { name: "Jun", sales: 165, revenue: 40 },
  { name: "Jul", sales: 170, revenue: 70 },
  { name: "Aug", sales: 205, revenue: 100 },
  { name: "Sep", sales: 230, revenue: 110 },
  { name: "Oct", sales: 210, revenue: 120 },
  { name: "Nov", sales: 240, revenue: 150 },
  { name: "Dec", sales: 235, revenue: 140 },
];

export default function RechartsAreaChart() {
  return (
    <div className="w-full h-full min-h-[310px]">
      <ResponsiveContainer width="100%" height={310}>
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
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#465FFF" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#465FFF" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#9CB9FF" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#9CB9FF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: "#94a3b8" }}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: "#94a3b8" }}
          />
          <Tooltip 
            contentStyle={{ 
              borderRadius: "8px", 
              border: "none", 
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" 
            }}
          />
          <Area
            type="monotone"
            dataKey="sales"
            stroke="#465FFF"
            fillOpacity={1}
            fill="url(#colorSales)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#9CB9FF"
            fillOpacity={1}
            fill="url(#colorRevenue)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
