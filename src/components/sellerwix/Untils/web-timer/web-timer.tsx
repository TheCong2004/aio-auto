"use client";
import React from "react";

export default function WebTimer() {
  return (
    <iframe
      src="https://www.online-stopwatch.com/"
      className="w-full h-screen border-none"
      title="Web Timer"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
