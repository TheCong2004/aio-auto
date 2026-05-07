"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { name: "Jan", value: 168 },
  { name: "Feb", value: 385 },
  { name: "Mar", value: 201 },
  { name: "Apr", value: 298 },
  { name: "May", value: 187 },
  { name: "Jun", value: 195 },
  { name: "Jul", value: 291 },
  { name: "Aug", value: 110 },
  { name: "Sep", value: 215 },
  { name: "Oct", value: 390 },
  { name: "Nov", value: 280 },
  { name: "Dec", value: 112 },
];

export default function RechartsBarChart() {
  return (
    <div className="w-full h-full min-h-[180px]">
      <ResponsiveContainer width="100%" height={180}>
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 0,
            left: 0,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: "#94a3b8" }}
            dy={10}
          />
          <YAxis hide />
          <Tooltip 
            cursor={{ fill: "#f8fafc" }}
            contentStyle={{ 
              borderRadius: "8px", 
              border: "none", 
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" 
            }}
          />
          <Bar 
            dataKey="value" 
            fill="#465fff" 
            radius={[4, 4, 0, 0]} 
            barSize={30}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
