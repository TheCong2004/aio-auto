"use client";
import React from "react";

export default function InvisibleText() {
  return (
    <iframe
      src="https://convertcase.net/invisible-text-generator/"
      className="w-full h-screen border-none"
      title="Invisible Text"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
