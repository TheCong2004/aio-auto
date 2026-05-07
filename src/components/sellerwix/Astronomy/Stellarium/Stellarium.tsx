"use client";
import React from "react";

export default function Stellarium() {
  return (
    <iframe
      src="https://stellarium-web.org/"
      className="w-full h-screen border-none"
      title="Stellarium Web"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
