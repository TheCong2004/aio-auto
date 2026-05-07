"use client";
import React from "react";

export default function MarkdownEditor() {
  return (
    <iframe
      src="https://stackedit.io/app#"
      className="w-full h-screen border-none"
      title="Markdown Editor"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
