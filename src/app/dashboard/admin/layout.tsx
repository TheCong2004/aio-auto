"use client";

import { useSidebar } from "@/context/SidebarContext";
import AppHeader from "@/layout/AppHeader";
import AppSidebar from "@/layout/AppSidebar";
import Backdrop from "@/layout/Backdrop";
import React, { Suspense } from "react";

// Loading Skeleton Component
function PageLoadingSkeleton() {
  return (
    <div className="space-y-6 p-6 animate-pulse">
      {/* Header skeleton */}
      <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-lg w-1/3"></div>
      
      {/* Breadcrumb skeleton */}
      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-lg w-1/2"></div>
      
      {/* Content grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-48 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
        ))}
      </div>
      
      {/* Table skeleton */}
      <div className="space-y-3">
        <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
        <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
        <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
        <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();

  // Tính toán khoảng trống (margin) để nội dung không bị Sidebar che mất
  // Cố định 290px khi mở rộng và 90px khi thu nhỏ
  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
      ? "lg:ml-[290px]"
      : "lg:ml-[90px]";

  return (
    <div className="h-screen overflow-hidden bg-slate-50 xl:flex dark:bg-slate-950">
      {/* 1. Sidebar bên tay trái */}
      <AppSidebar />

      {/* 2. Lớp phủ khi mở Sidebar trên điện thoại */}
      <Backdrop />

      {/* 3. Vùng nội dung chính bên tay phải */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${mainContentMargin} overflow-hidden`}
      >
        {/* Thanh Header nằm trên cùng */}
        <AppHeader />

        {/* Nội dung chi tiết của từng trang (page.tsx) */}
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="mx-auto max-w-screen-2xl p-4 md:p-6 h-full">
            <Suspense fallback={<PageLoadingSkeleton />}>
              {children}
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  );
}
