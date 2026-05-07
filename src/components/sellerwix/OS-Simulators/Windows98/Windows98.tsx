"use client";
import React from "react";

export default function Windows98() {
  return (
    <iframe
      src="https://98.js.org/"
      className="w-full h-screen border-none"
      title="Windows 98 Simulator"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
