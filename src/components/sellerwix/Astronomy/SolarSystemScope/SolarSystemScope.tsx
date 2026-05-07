"use client";
import React from "react";

export default function SolarSystemScope() {
  return (
    <iframe
      src="https://www.solarsystemscope.com"
      className="w-full h-screen border-none"
      title="Solar System Scope"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
