"use client";
import React from "react";

export default function PixelDiff() {
  const tools = [
    { name: "Diffchecker", url: "https://www.diffchecker.com/" },
    { name: "Pixel Compare", url: "https://www.pixeldiff.com/" },
  ];

  return (
    <div className="w-full space-y-6">
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <h1 className="text-2xl font-bold">Pixel Diff</h1>
        <p className="mt-2 text-gray-600">Compare images pixel by pixel</p>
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
