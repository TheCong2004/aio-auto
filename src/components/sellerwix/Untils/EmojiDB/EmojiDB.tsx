"use client";
import React from "react";

export default function EmojiDB() {
  return (
    <iframe
      src="https://emojidb.org/"
      className="w-full h-screen border-none"
      title="EmojiDB"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
}
