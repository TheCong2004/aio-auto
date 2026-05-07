"use client";
import React from "react";

export default function NASAEyes() {
  return (
    <iframe
      src="https://eyes.nasa.gov/apps/solar-system/#/home"
      className="w-full h-screen border-none"
      title="NASA Eyes"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
