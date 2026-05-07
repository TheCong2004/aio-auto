"use client";
import React from "react";

export default function WebCheck() {
  return (
    <iframe
      src="https://webcheck.dansec.red/"
      className="w-full h-screen border-none"
      title="Web Check"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
