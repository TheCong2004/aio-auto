"use client";
import React from "react";

export default function JSONtoExcel() {
  const tools = [
    { name: "JSON to Excel Converter", url: "https://jsoncrack.com/" },
    { name: "Online JSON Converter", url: "https://www.convertjson.com/" },
  ];

  return (
    <div className="w-full space-y-6">
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <h1 className="text-2xl font-bold">JSON to Excel</h1>
        <p className="mt-2 text-gray-600">Convert JSON data to Excel spreadsheets</p>
      </div>
      {tools.map((tool) => (
        <div key={tool.name} className="rounded-lg border border-gray-200 bg-white overflow-hidden">
          <div className="bg-gray-100 p-4">
            <span className="font-semibold text-gray-700">{tool.name}</span>
          </div>
          <iframe
            src={tool.url}
            className="w-full h-[600px] border-none"
            title={tool.name}
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
          />
        </div>
      ))}
    </div>
  );
}
