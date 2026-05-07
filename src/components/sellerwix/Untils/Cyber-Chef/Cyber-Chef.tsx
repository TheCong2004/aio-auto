"use client";
import React from "react";

export default function CyberChef() {
  return (
    <iframe
      src="https://gchq.github.io/CyberChef/"
      className="w-full h-screen border-none"
      title="Cyber Chef"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
