"use client";
import React from "react";
// Sidebar Sellerwix style


import {
Settings, Users, Home, BarChart2, Ticket, Store, LayoutGrid, ShoppingCart, PenTool, Clock, Archive, TrendingUp, DollarSign, Megaphone, Globe, User, Zap, Share2, Bot, MessageCircle, Chrome 
} from "lucide-react";

export type NavSubItem = {
  name: string;
  path: string;
  pro?: boolean;
  new?: boolean;
  children?: NavSubItem[];
};

export type NavItem = {
  name: string;
  icon?: React.ReactNode;
  path?: string;
  pro?: boolean;
  subItems?: NavSubItem[];
};

export const sellerwixMenu: NavItem[] = [
  {
    name: "Trang chủ",
    icon: <Home size={20} />,
    path: "/dashboard/admin/Dashboard",
  },
  {
    name: "DonutBrowser",
    icon: <Chrome size={20} />,
    path: "/dashboard/admin/DonutBrowser",
  },
  {
    name: "Postiz - Social Media",
    icon: <Share2 size={20} />,
    path: "/dashboard/admin/Postiz/launches",
  },
  {
    name: "Chat",
    icon: <MessageCircle size={20} />,
    path: "/dashboard/admin/chat",
  },
  {
  name: "FB AIO Tools",
  icon: <Zap size={20} />,           // Bạn có thể đổi icon khác nếu muốn
  subItems: [
    {
      name: "Block Seen Chat",
      path: "/dashboard/admin/tools/block-seen-chat",
    },
    {
      name: "Block Seen Story",
      path: "/dashboard/admin/tools/block-seen-story",
    },
    {
      name: "Tải Video (FB / Threads / TikTok)",
      path: "/dashboard/admin/tools/download-video",
    },
    {
      name: "Dừng New Feed",
      path: "/dashboard/admin/tools/stop-new-feed",
    },
    {
      name: "Hiển thị Total Reactions",
      path: "/dashboard/admin/tools/show-total-reactions",
    },
    {
      name: "Web Timer",
      path: "/dashboard/admin/tools/web-timer",
    },
    {
      name: "Chặn Link Quảng Cáo",
      path: "/dashboard/admin/tools/block-open-urls",
    },
    {
      name: "Lấy User ID / Group ID / Page ID",
      path: "/dashboard/admin/tools/get-ids",
    },
    {
      name: "Lấy fb_dtsg Token",
      path: "/dashboard/admin/tools/get-fbdtsg",
    },
    // Bạn có thể thêm tiếp các tính năng khác sau
  ],
},
    {
    name: "Insights",
    icon: <BarChart2 size={20} />,
    path: "/dashboard/admin/Insights",
  },
     {
    name: "Tickets",
    icon: <Ticket size={20} />,
    path: "/dashboard/admin/Tickets",
  },
  {
    name: "Stores",
    icon: <Store size={20} />,
    path: "/dashboard/admin/Stores",
  },
  {
    name: "Listing",
    icon: <LayoutGrid size={20} />,
    path: "/dashboard/admin/listing",
  },
  {
    name: "Product Management",
    icon: <BarChart2 size={20} />,
    path: "/dashboard/admin/ProductManagement",
  },
  {
    name: "Design Management",
    icon: <Ticket size={20} />,
    path: "/dashboard/admin/DesignManagement",
  },
  {
    name: "Order Management",
    icon: <ShoppingCart size={20} />,
    path: "/dashboard/admin/OrderManagement",
  },
    {
    name: "Sales By Product",
    icon: <TrendingUp size={20} />,
    path: "/dashboard/admin/SalesByProduct",
  },
  {
    name: "Self-Print Orders",
    icon: <Ticket size={20} />,
    path: "/dashboard/admin/SelfPrintOrders",
  },
  {
    name: "User Management",
    icon: <Users size={20} />,
    path: "/dashboard/admin/users",
  },
  {
    name: "History",
    icon: <Clock size={20} />,
    path: "/dashboard/admin/history",
  },
  {
    name: "Archived",
    icon: <Archive size={20} />,
    path: "/dashboard/admin/archived",
  },
    // New sections based on screenshots
    {
      name: "Financeial",
      icon: <DollarSign size={20} />,
      subItems: [
        { name: "Payment Settings", path: "/dashboard/admin/Financeial/Paymentsettings" },
        { name: "Revenue", path: "/dashboard/admin/Financeial/Revenue" },
        { name: "Payment History", path: "/dashboard/admin/Financeial/PaymentHistory" },
      ],
    },
    {
      name: "Maketing",
      icon: <Megaphone size={20} />,
      subItems: [
        { name: "Settings", path: "/dashboard/admin/Maketing/Settings" },
        { name: "Profit Ads", path: "/dashboard/admin/Maketing/ProfitAds" },
        { name: "Profit Ads issues", path: "/dashboard/admin/Maketing/ProfitAdsIssues" },
      ],
    },
    {
      name: "Google Ads",
      icon: <Globe size={20} />,
      subItems: [
        { name: "Register Ads", path: "/dashboard/admin/GoogleAds/RegisterAds" },
        { name: "Ads Transactions", path: "/dashboard/admin/GoogleAds/AdsTransactions" },
      ],
    },
  {
    name: "Account",
    icon: <User size={20} />,
    subItems: [
      { name: "Profile", path: "/dashboard/admin/Account/profile" },
      { name: "Store Configuration", path: "/dashboard/admin/Account/StoreConfiguration" },
    ],
  },
  {
    name: "Settings",
    icon: <Settings size={20} />,
    subItems: [
      { name: "Customer Page", path: "/dashboard/admin/Settings/CustomerPage" },
      { name: "Domain", path: "/dashboard/admin/Settings/Domain" },
      { name: "Shop", path: "/dashboard/admin/Settings/Shop" },
    ],
  },
 {
    name: "OSINT Tools",
    icon: <PenTool size={20} />,
    subItems: [
      { name: "search", path: "/dashboard/admin/OSINT-Tools/search" },
      { name: "IP Infor", path: "/dashboard/admin/OSINT-Tools/ip-infor" },
      { name: "Ip Location", path: "/dashboard/admin/OSINT-Tools/ip-location" },
      { name: "Github Osint", path: "/dashboard/admin/OSINT-Tools/githug-osint" },
      { name: "cheat Sheets", path: "/dashboard/admin/OSINT-Tools/cheat-Sheets" },
      { name: "Osint Sources", path: "/dashboard/admin/OSINT-Tools/Osint-Sources" },
      { name: "Web check", path: "/dashboard/admin/OSINT-Tools/web-check" },
      { name: "Map", path: "/dashboard/admin/OSINT-Tools/map" },
      { name: "tip", path: "/dashboard/admin/OSINT-Tools/tip" },
      
    ],
  },
  {
    name: "Untils",
    icon: <Settings size={20} />,
    subItems: [
      { name: "JSON to Excel", path: "/dashboard/admin/Untils/JSON-to-Excel" },
      { name: "JSON Crack", path: "/dashboard/admin/Untils/JSON-Crack" },
      { name: "Markdown to Word", path: "/dashboard/admin/Untils/Markdown-to-Word" },
      { name: "Markdown Editor", path: "/dashboard/admin/Untils/Markdown-Editor" },
      { name: "Pixel Diff", path: "/dashboard/admin/Untils/Pixel-Diff" },
      { name: "Invisible text", path: "/dashboard/admin/Untils/invisible-text" },
      { name: "Web timer", path: "/dashboard/admin/Untils/web-timer" },
      { name: "iFocus", path: "/dashboard/admin/Untils/iFocus" },
      { name: "Titan Bench", path: "/dashboard/admin/Untils/Titan-Bench" },
      { name: "IT Tools", path: "/dashboard/admin/Untils/IT-Tools" },
      { name: "Online Tools", path: "/dashboard/admin/Untils/Online-Tools" },
      { name: "Cyber Chef", path: "/dashboard/admin/Untils/Cyber-Chef" },
      { name: "Webcrack", path: "/dashboard/admin/Untils/webcrack" },
      { name: "De4Js", path: "/dashboard/admin/Untils/De4Js" },
      { name: "DeObf Js", path: "/dashboard/admin/Untils/DeObf-Js" },
      { name: "Thiings", path: "/dashboard/admin/Untils/Thiings" },
      { name: "Simple Icons", path: "/dashboard/admin/Untils/Simple-Icons" },
      { name: "Iconify", path: "/dashboard/admin/Untils/Iconify" },
      { name: "EmojiDB", path: "/dashboard/admin/Untils/EmojiDB" },
      { name: "Cheat.sh", path: "/dashboard/admin/Untils/Cheat-sh" },
      { name: "AIO Buff", path: "/dashboard/admin/Untils/AIO-Buff" },
      { name: "Unlock", path: "/dashboard/admin/Untils/Unlock" },
      { name: "Accounts", path: "/dashboard/admin/Untils/Accounts" },
      { name: "Useful Scripts", path: "/dashboard/admin/Untils/Useful-Scripts" },
    ],
  },
  {
    name: "OS Simulators",
    icon: <Ticket size={20} />,
    subItems: [
      { name: "Hacker", path: "/dashboard/admin/OS-Simulators/Hacker" },
      { name: "Bios CMOS", path: "/dashboard/admin/OS-Simulators/BiosCMOS" },
      { name: "Google Terminal", path: "/dashboard/admin/OS-Simulators/GoogleTerminal" },
      { name: "Startup Screen", path: "/dashboard/admin/OS-Simulators/StartupScreen" },
      { name: "Online Dos", path: "/dashboard/admin/OS-Simulators/OnlineDos" },
      { name: "Norton Commander", path: "/dashboard/admin/OS-Simulators/NortonCommander" },
      { name: "Win XP Simulator", path: "/dashboard/admin/OS-Simulators/WinXPSimulator" },
      { name: "Jurassic Surveillance", path: "/dashboard/admin/OS-Simulators/JurassicSurveillance" },
      { name: "Jurassic Console", path: "/dashboard/admin/OS-Simulators/JurassicConsole" },
      { name: "macOS", path: "/dashboard/admin/OS-Simulators/macOS" },
      { name: "Windows 11", path: "/dashboard/admin/OS-Simulators/Windows11" },
      { name: "Windows 10", path: "/dashboard/admin/OS-Simulators/Windows10" },
      { name: "Windows 98", path: "/dashboard/admin/OS-Simulators/Windows98" },
      { name: "Windows 96", path: "/dashboard/admin/OS-Simulators/Windows96" },
      { name: "Hacker Simulator", path: "/dashboard/admin/OS-Simulators/HackerSimulator" },
      { name: "Prank & Troll", path: "/dashboard/admin/OS-Simulators/PrankTroll" },
    ],
  },
  {
    name: "Astronomy",
    icon: <Globe size={20} />,
    subItems: [
      { name: "Solar System Scope", path: "/dashboard/admin/Astronomy/SolarSystemScope" },
      { name: "NASA Eyes", path: "/dashboard/admin/Astronomy/NASAEyes" },
      { name: "Stellarium Web", path: "/dashboard/admin/Astronomy/Stellarium" },
    ],
  },
  {
    name: "Games & Fun",
    icon: <LayoutGrid size={20} />,
    subItems: [
      { name: "Jump King", path: "/dashboard/admin/Games/JumpKing" },
      { name: "Across Multiverse", path: "/dashboard/admin/Games/AcrossMultiverse" },
      { name: "Flamed Dogo", path: "/dashboard/admin/Games/FlamedDogo" },
      { name: "Chat Screenshot", path: "/dashboard/admin/Games/ChatScreenshot" },
      { name: "Sound Effects", path: "/dashboard/admin/Games/SoundEffects" },
      { name: "Scare Maze", path: "/dashboard/admin/Games/ScareMaze" },
      { name: "Minesweeper", path: "/dashboard/admin/Games/Minesweeper" },
      { name: "Tetris", path: "/dashboard/admin/Games/Tetris" },
    ],
  },
  {
    name: "Animations",
    icon: <LayoutGrid size={20} />,
    subItems: [
      { name: "DVD Screensaver", path: "/dashboard/admin/Animations/DVDScreensaver" },
      { name: "Pipes Screensaver", path: "/dashboard/admin/Animations/PipesScreensaver" },
      { name: "Blue Death - BSOD", path: "/dashboard/admin/Animations/BlueDeath" },
      { name: "Cracked Screen", path: "/dashboard/admin/Animations/CrackedScreen" },
      { name: "FBI Warning", path: "/dashboard/admin/Animations/FBIWarning" },
      { name: "Fake Virus Prank", path: "/dashboard/admin/Animations/FakeVirus" },
      { name: "Cracked Desktop", path: "/dashboard/admin/Animations/CrackedDesktop" },
      { name: "Matrix Code Rain", path: "/dashboard/admin/Animations/MatrixCodeRain" },
      { name: "Static TV Noise", path: "/dashboard/admin/Animations/StaticTVNoise" },
    ],
  },
];