"use client";
import React from "react";

const AdminToolsPage = () => {
  const proxyUrl = "https://selerwin-clean-tool.thecong261020.workers.dev/?url=https://tinywow.com";

  return (
    <div className="w-full h-screen bg-white">
      {/* Container bọc Iframe - Đảm bảo không bị các component Dashboard khác đè lên */}
      <div className="relative w-full h-full border-none overflow-hidden">
        
        {/* 1. Lớp phủ che Header của TinyWow (Nếu Worker chưa ẩn kịp) */}
        <div className="absolute top-0 left-0 w-full h-[70px] bg-white z-10" />

     <iframe
        src={proxyUrl}
        className="w-full h-[calc(100vh+70px)] -mt-[70px] border-none"
        title="Selerwin Tools"
        // Quan trọng: Phải có allow-same-origin để nó đọc được Header ALLOWALL từ Worker
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-downloads"
        // Chống bị chặn bởi Referrer Policy
        referrerPolicy="no-referrer"
        allowFullScreen
        />
      </div>
    </div>
  );
};

export default AdminToolsPage;