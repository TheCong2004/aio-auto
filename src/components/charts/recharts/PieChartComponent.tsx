"use client";

import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend
} from "recharts";

const data = [
  { name: "Electronics", value: 400 },
  { name: "Apparel", value: 300 },
  { name: "Home", value: 300 },
  { name: "Books", value: 200 },
];

const COLORS = ["#465fff", "#818cf8", "#c084fc", "#fb7185"];

export default function RechartsPieChart() {
  return (
    <div className="w-full h-full min-h-[250px]">
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              borderRadius: "8px", 
              border: "none", 
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" 
            }}
          />
          <Legend iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
