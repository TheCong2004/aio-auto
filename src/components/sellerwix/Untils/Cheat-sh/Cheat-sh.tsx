"use client";
import React from "react";

export default function Cheatsh() {
  return (
    <iframe
      src="https://cheat.sh/"
      className="w-full h-screen border-none"
      title="Cheat.sh"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
