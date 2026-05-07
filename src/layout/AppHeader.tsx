"use client";

import React, { useState, useRef, useEffect } from "react";
// Đã thêm Sun, Moon vào danh sách import
import { Copy, LogOut, ChevronDown, Zap, Megaphone, ChevronRight, Sun, Moon } from "lucide-react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useSidebar } from "@/context/SidebarContext";
// Import hook useTheme từ file ThemeContext bạn đã tạo (hãy điều chỉnh lại đường dẫn nếu cần)
import { useTheme } from "@/context/ThemeContext"; 
import QuickLeadForm from "./QuickLeadForm";
import UserMetaCard from "@/components/user-profile/UserMetaCard";
import UserInfoCard from "@/components/user-profile/UserInfoCard";
import UserAddressCard from "@/components/user-profile/UserAddressCard";
import SearchBox from "@/components/header/SearchBox";
import NotificationDropdown from "@/components/header/NotificationDropdown";

const NOTIFICATIONS_DATA = [
  "Hệ thống sẽ bảo trì vào 24:00 tối nay",
  "CS2 Bình Thạnh vừa đạt mốc 500 học viên mới",
  "Khuyến mãi 20% cho các gói Combo trong tháng 3",
  "Chào mừng giảng viên mới gia nhập đội ngũ MONA",
];

const TICKER_ITEMS = [NOTIFICATIONS_DATA[3], ...NOTIFICATIONS_DATA];

const AppHeader: React.FC = () => {
  const [showQuickLead, setShowQuickLead] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const { toggleSidebar, toggleMobileSidebar } = useSidebar();
  // Khởi tạo theme và toggleTheme từ Context
  const { theme, toggleTheme } = useTheme(); 
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  const userData = {
    firstName: "Công",
    lastName: "Võ Thế",
    email: "cong.vo@sellerwix.com",
    phone: "+84 123 456 789",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80",
    role: "Admin Manager",
    location: "Hà Nội, Việt Nam",
    code: "KHA-43587",
  };

  const getInitials = (firstName: string, lastName: string) =>
    `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  const handleToggleSidebar = () => {
    if (window.innerWidth >= 1024) toggleSidebar();
    else toggleMobileSidebar();
  };

  const handleCopyCode = () => navigator.clipboard.writeText(userData.code);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isDropdownOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-[#2A2F3A] dark:bg-[#0F1115]/80">

        {/* === TICKER BAR === */}
        <div className="h-7 w-full overflow-hidden bg-[#FF8A3D]">
          <div className="mx-auto flex h-full max-w-[1600px] items-center px-4 lg:px-8 gap-3">

            {/* HOT Badge */}
            <div className="flex items-center gap-2 border-r border-white/20 pr-4">
              <span className="relative flex h-4 items-center justify-center overflow-hidden rounded-md p-[1px]">
                <span className="absolute inset-[-1000%] animate-[spin_1.5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#fff_0%,#ffe4c4_25%,#fff_50%,#ffe4c4_75%,#fff_100%)]" />
                <div className="relative z-10 flex items-center gap-1 rounded-[5px] bg-white px-1.5 py-0.5 text-[9px] font-black text-[#FF8A3D] uppercase italic tracking-wider">
                  <Zap size={10} fill="currentColor" /> HOT
                </div>
              </span>
            </div>

            {/* Ticker Content */}
            <div className="relative flex-1 overflow-hidden h-full">
              <ul className="animate-ticker-wheel flex flex-col">
                {TICKER_ITEMS.map((note, i) => (
                  <li
                    key={i}
                    className="flex h-7 items-center gap-2 shrink-0"
                  >
                    <Megaphone size={13} className="text-white/80" />
                    {/* font-sans = Inter, semibold, size đồng bộ sidebar */}
                    <span className="truncate text-[11px] font-sans font-semibold text-white italic tracking-wide">
                      {note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <button className="flex items-center gap-1 text-[11px] font-sans font-semibold text-white/80 hover:text-white transition-colors whitespace-nowrap">
              Chi tiết <ChevronRight size={13} />
            </button>
          </div>
        </div>

        {/* === MAIN TOOLBAR === */}
        <div className="mx-auto h-14 max-w-[1600px] flex items-center justify-between px-4 lg:px-8">

          {/* Left Side */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleToggleSidebar}
              className="group p-2 hover:bg-[#FF8A3D]/8 rounded-lg transition-colors lg:hidden xl:block"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-slate-500 group-hover:text-[#FF8A3D] transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Search Box */}
            <SearchBox 
              placeholder="Tìm kiếm trang, tính năng..."
              onSearch={(query) => console.log("Search:", query)}
            />
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="group flex items-center justify-center w-11 h-11 p-0 text-slate-600 bg-white dark:bg-[#2A2F3A] border border-slate-200 dark:border-slate-700 rounded-full hover:bg-[#FF8A3D]/8 hover:text-[#FF8A3D] dark:hover:border-[#FF8A3D] transition-all duration-200"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 transition-colors" />
              ) : (
                <Moon className="w-5 h-5 transition-colors" />
              )}
            </button>

            {/* 🔔 Notification Dropdown */}
            <NotificationDropdown />

            {/* 👤 Avatar + Dropdown */}
            <div className="relative ml-1" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="group flex items-center gap-2 cursor-pointer hover:bg-[#FF8A3D]/8 px-2 py-1.5 rounded-lg transition-all duration-200"
              >
                {/* Avatar */}
                <div className="w-9 h-9 rounded-full flex items-center justify-center relative bg-gradient-to-br from-[#FF8A3D] to-[#e06520]">
                  <DotLottieReact
                    src="/animation/test.lottie"
                    loop
                    autoplay
                    style={{ width: "140%", height: "140%", position: "absolute", zIndex: 999 }}
                  />
                </div>

                {/* Tên user — font Inter semibold đồng bộ sidebar */}
                <div className="hidden sm:block text-left">
                  <p className="text-[13px] font-sans font-semibold text-slate-700 dark:text-slate-200 leading-tight group-hover:text-[#FF8A3D] transition-colors">
                    {userData.firstName} {userData.lastName}
                  </p>
                  <p className="text-[11px] font-sans font-semibold text-slate-400 dark:text-slate-500 leading-tight">
                    {userData.role}
                  </p>
                </div>

                <ChevronDown
                  className={`w-4 h-4 text-slate-400 group-hover:text-[#FF8A3D] transition-all duration-200 ${isDropdownOpen ? "rotate-180 text-[#FF8A3D]" : ""}`}
                />
              </button>

              {/* Dropdown */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-50 dark:bg-[#2A2F3A] dark:border-slate-700 max-h-[70vh] overflow-y-auto">

                  {/* User Info Header */}
                  <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-[#FF8A3D]/5 dark:bg-[#FF8A3D]/5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full flex items-center justify-center bg-gradient-to-br from-[#FF8A3D] to-[#e06520] flex-shrink-0">
                        <span className="text-white font-sans font-semibold text-base">
                          {getInitials(userData.firstName, userData.lastName)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="text-[13.5px] font-sans font-semibold text-slate-800 dark:text-white truncate">
                          {userData.firstName} {userData.lastName}
                        </h5>
                        <p className="text-[12px] font-sans font-semibold text-[#FF8A3D]">{userData.role}</p>
                        <p className="text-[11px] font-sans font-semibold text-slate-400 dark:text-slate-500 mt-0.5 truncate">{userData.email}</p>
                      </div>
                    </div>

                    {/* Mã khách hàng */}
                    <div className="mt-3 pt-3 border-t border-[#FF8A3D]/15">
                      <span className="text-[11px] font-sans font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                        Mã khách hàng
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] font-mono font-bold text-[#FF8A3D]">{userData.code}</span>
                        <button
                          onClick={handleCopyCode}
                          className="group p-1 hover:bg-[#FF8A3D]/10 rounded transition-colors"
                        >
                          <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF8A3D] transition-colors" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-3">
                    <button
                      onClick={() => {
                        setShowProfileModal(true);
                        setIsDropdownOpen(false);
                      }}
                      className="group w-full text-left px-3 py-2.5 text-[13px] font-sans font-semibold text-slate-600 dark:text-slate-300 hover:bg-[#FF8A3D]/8 hover:text-[#FF8A3D] rounded-lg transition-all duration-150"
                    >
                      → Xem hồ sơ đầy đủ
                    </button>
                  </div>

                  {/* Logout */}
                  <button className="group w-full px-4 py-3 text-left text-[13px] font-sans font-semibold text-white bg-[#FF8A3D] hover:bg-[#e06520] rounded-b-xl flex items-center gap-2 transition-colors duration-200">
                    <LogOut className="w-4 h-4" />
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
          <div className="w-full max-w-4xl bg-white dark:bg-[#0F1115] rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">

            {/* Modal Header */}
            <div className="sticky top-0 bg-[#FF8A3D]/5 dark:bg-[#2A2F3A] border-b border-slate-200 dark:border-slate-700 p-6 flex items-center justify-between">
              <h2 className="text-[18px] font-sans font-semibold text-slate-800 dark:text-white">
                Hồ sơ người dùng
              </h2>
              <button
                onClick={() => setShowProfileModal(false)}
                className="group p-1.5 text-slate-400 hover:text-[#FF8A3D] hover:bg-[#FF8A3D]/8 rounded-lg transition-all duration-150 text-[13px] font-sans font-semibold"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              <UserMetaCard />
              <UserInfoCard />
              <UserAddressCard />
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 dark:bg-[#2A2F3A] border-t border-slate-200 dark:border-slate-700 p-6 flex justify-end gap-3">
              <button
                onClick={() => setShowProfileModal(false)}
                className="px-5 py-2 text-[13px] font-sans font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              >
                Đóng
              </button>
              <button className="px-5 py-2 text-[13px] font-sans font-semibold text-white bg-[#FF8A3D] hover:bg-[#e06520] rounded-lg transition-colors">
                Lưu thay đổi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Lead Modal */}
      {showQuickLead && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md">
          <QuickLeadForm
            onClose={() => setShowQuickLead(false)}
            createdBy={`${userData.firstName} ${userData.lastName}`}
            createdDate={new Date().toLocaleDateString("vi-VN")}
          />
        </div>
      )}
    </>
  );
};

export default AppHeader;