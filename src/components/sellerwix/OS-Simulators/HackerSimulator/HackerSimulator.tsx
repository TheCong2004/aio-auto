"use client";
import React from "react";

export default function HackerSimulator() {
  return (
    <iframe
      src="https://hacker-simulator.com/"
      className="w-full h-screen border-none"
      title="Hacker Simulator"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
