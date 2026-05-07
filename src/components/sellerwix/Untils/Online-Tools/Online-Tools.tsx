"use client";
import React from "react";

export default function OnlineTools() {
  const tools = [
    { name: "Online Converter", url: "https://www.onlineconverter.com/" },
    { name: "Online Tools", url: "https://www.online-convert.com/" },
  ];

  return (
    <div className="w-full space-y-6">
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <h1 className="text-2xl font-bold">Online Tools</h1>
        <p className="mt-2 text-gray-600">Various online utility tools</p>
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
