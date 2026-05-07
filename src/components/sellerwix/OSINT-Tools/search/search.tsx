"use client";
import React from "react";

export default function Search() {
  const tools = [
    { name: "IT Tools", url: "https://it-tools.tech/" },
    { name: "Creative Products & Ideas", url: "https://www.thiings.co/things" },
  ];

  return (
    <div className="w-full space-y-6">
      {tools.map((tool) => (
        <iframe
          key={tool.name}
          src={tool.url}
          className="w-full h-screen border-none"
          title={tool.name}
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        />
      ))}
    </div>
  );
}
