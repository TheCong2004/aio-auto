"use client";
import React, { useRef, useState, useCallback, useEffect, useMemo, memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useSidebar } from "../context/SidebarContext";
import { ChevronDownIcon, HorizontaLDots } from "../icons/index";
import { Rocket } from "lucide-react";

import {
  NavItem,
  sellerwixMenu,
} from "../constants/navigation";

interface AppSidebarProps {
  children?: React.ReactNode;
}

const AppSidebar: React.FC<AppSidebarProps> = ({ children }) => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();
  const [openSubmenu, setOpenSubmenu] = useState<{
    type: string;
    index: number;
  } | null>(null);
  
  const [openChild, setOpenChild] = useState<Record<string, boolean>>({});
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [submenuHeights, setSubmenuHeights] = useState<Record<string, number>>({});

  const isActive = useCallback((path: string) => path === pathname, [pathname]);
  const isParentActive = useCallback(
    (nav: NavItem) => {
      if (nav.path && isActive(nav.path)) return true;
      return nav.subItems?.some((sub) => isActive(sub.path)) || false;
    },
    [isActive],
  );

  useEffect(() => {
    const findActiveMenu = (items: NavItem[], menuType: string) => {
      items.forEach((nav, index) => {
        if (nav.subItems?.some((sub) => sub.path === pathname)) {
          setOpenSubmenu({ type: menuType, index });
        }
      });
    };
    findActiveMenu(sellerwixMenu, "sellerwix");
  }, [pathname]);

  useEffect(() => {
    Object.keys(subMenuRefs.current).forEach((key) => {
      const el = subMenuRefs.current[key];
      if (el && el.scrollHeight > 0) {
        setSubmenuHeights((prev) => ({
          ...prev,
          [key]: el.scrollHeight,
        }));
      }
    });
  }, [openSubmenu, openChild]);

  const handleSubmenuToggle = useCallback((index: number, menuType: string) => {
    setOpenSubmenu((prev) =>
      prev?.type === menuType && prev?.index === index
        ? null
        : { type: menuType, index },
    );
  }, []);

  const handleChildToggle = useCallback((name: string) => {
    setOpenChild((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  }, []);

  const renderMenuItems = useCallback((items: NavItem[], menuType: string) => (
    <ul className="flex flex-col gap-2">
      {items.map((nav, index) => {
        const isOpen = openSubmenu?.type === menuType && openSubmenu?.index === index;
        const parentActive = isParentActive(nav);

        return (
          <li key={nav.name} className="relative">

            {/* --- MỤC CHA CÓ MENU CON --- */}
            {nav.subItems ? (
              <button
                onClick={() => handleSubmenuToggle(index, menuType)}
                className={`menu-item group w-full transition-all duration-150 ${
                  isOpen || parentActive
                    ? "bg-[#FF8A3D]/10 text-[#FF8A3D]"
                    : "text-slate-600 hover:bg-[#FF8A3D]/8 hover:text-[#FF8A3D] dark:text-slate-600 dark:hover:bg-[#FF8A3D]/10 dark:hover:text-[#FF8A3D]"
                } ${!isExpanded && !isHovered ? "lg:justify-center" : "lg:justify-start"}`}
              >
                {/* Icon đổi màu khi hover */}
                <span
                  className={`flex-shrink-0 transition-colors duration-150 ${
                    isOpen || parentActive
                      ? "text-[#FF8A3D]"
                      : "text-slate-400 group-hover:text-[#FF8A3D] dark:text-slate-600 dark:group-hover:text-[#FF8A3D]"
                  }`}
                >
                  {nav.icon}
                </span>

                {(isExpanded || isHovered || isMobileOpen) && (
                  <div className="flex flex-1 items-center justify-between overflow-hidden">
                    <span className="menu-item-text truncate font-sans font-semibold">
                      {nav.name}
                    </span>

                    {nav.pro && (
                      <span className="relative flex scale-[0.8] items-center justify-center overflow-hidden rounded-sm p-[2px]">
                        <span className="absolute inset-[-1000%] animate-[spin_1.5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#f59e0b_0%,#fff_25%,#fbbf24_50%,#fff_75%,#f59e0b_100%)]" />
                        <div className="relative z-10 flex items-center gap-1 rounded-sm bg-amber-400 px-2 py-0.5 text-[8px] font-sans text-slate-950 italic">
                          <Rocket size={8} fill="currentColor" />
                          <span>Addon</span>
                        </div>
                      </span>
                    )}

                    {/* Chevron đổi màu khi hover */}
                    <ChevronDownIcon
                      className={`ml-auto h-4 w-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#FF8A3D]" : "text-slate-600 group-hover:text-[#FF8A3D]"
                      }`}
                    />
                  </div>
                )}
              </button>

            ) : (
              /* --- MỤC CHA LÀ LINK TRỰC TIẾP --- */
              nav.path && (
                <Link
                  href={nav.path}
                  prefetch={true}
                  className={`menu-item group transition-all duration-150 ${
                    parentActive
                      ? "bg-[#FF8A3D] text-white"
                      : "text-slate-600 hover:bg-[#FF8A3D]/8 hover:text-[#FF8A3D] dark:text-slate-600 dark:hover:bg-[#FF8A3D]/10 dark:hover:text-[#FF8A3D]"
                  }`}
                >
                  {/* Icon đổi màu khi hover */}
                  <span
                    className={`flex-shrink-0 transition-colors duration-150 ${
                      parentActive ? "text-white" : "text-slate-400 group-hover:text-[#FF8A3D] dark:text-slate-600 dark:group-hover:text-[#FF8A3D]"
                    }`}
                  >
                    {nav.icon}
                  </span>

                  {(isExpanded || isHovered || isMobileOpen) && (
                    <div className="flex flex-1 items-center justify-between">
                      <span className="menu-item-text font-sans font-semibold">{nav.name}</span>
                      {nav.pro && (
                        <span className="relative flex scale-[0.8] items-center justify-center overflow-hidden rounded-sm p-[2px]">
                          <span className="absolute inset-[-1000%] animate-[spin_1.5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#f59e0b_0%,#fff_25%,#fbbf24_50%,#fff_75%,#f59e0b_100%)]" />
                          <div className="relative z-10 flex items-center gap-1 rounded-sm bg-amber-400 px-2 py-0.5 text-[8px] font-sans text-slate-950 italic">
                            <Rocket size={8} fill="currentColor" />
                            <span>Addon</span>
                          </div>
                        </span>
                      )}
                    </div>
                  )}
                </Link>
              )
            )}

            {/* --- SUBMENU DROPDOWN --- */}
            {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
              <div
                ref={(el) => {
                  if (el) {
                    subMenuRefs.current[`${menuType}-${index}`] = el;
                  }
                }}
                className="overflow-hidden transition-all duration-200"
                style={{
                  height:
                    isOpen
                      ? `${submenuHeights[`${menuType}-${index}`] || 0}px`
                      : "0px",
                }}
              >
                {/* Border trái màu cam */}
                <ul className="mt-1 ml-6 space-y-1 border-l-2 border-[#FF8A3D]/20 dark:border-[#FF8A3D]/15">
                  {nav.subItems.map((sub) => (
                    <li key={sub.name} className="relative">
                      {sub.children && sub.children.length > 0 ? (
                        <>
                          <button
                            type="button"
                            className={`menu-dropdown-item group flex w-full items-center justify-between gap-2 pl-5 text-left transition-colors duration-150 ${
                              isActive(sub.path)
                                ? "font-semibold text-[#FF8A3D]"
                                : "text-slate-500 hover:bg-[#FF8A3D]/8 hover:text-[#FF8A3D] dark:text-slate-600 dark:hover:text-[#FF8A3D]"
                            }`}
                            onClick={() => handleChildToggle(sub.name)}
                          >
                            <span className="whitespace-nowrap text-[13px]">{sub.name}</span>
                            <ChevronDownIcon
                              className={`ml-2 h-3 w-3 transition-transform duration-200 ${
                                openChild[sub.name]
                                  ? "rotate-180 text-[#FF8A3D]"
                                  : "text-slate-600 group-hover:text-[#FF8A3D]"
                              }`}
                            />
                          </button>
                          {openChild[sub.name] && (
                            <ul className="ml-4 mt-1 space-y-1">
                              {sub.children.map((child) => (
                                <li key={child.name}>
                                  <Link
                                    href={child.path}
                                    prefetch={true}
                                    className={`menu-dropdown-item flex items-center gap-2 pl-7 transition-colors duration-150 ${
                                      isActive(child.path)
                                        ? "font-semibold text-[#FF8A3D]"
                                        : "text-slate-500 hover:bg-[#FF8A3D]/8 hover:text-[#FF8A3D] dark:text-slate-600 dark:hover:text-[#FF8A3D]"
                                    }`}
                                  >
                                    <span className="whitespace-nowrap text-[13px]">{child.name}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : (
                        <Link
                          href={sub.path}
                          prefetch={true}
                          className={`menu-dropdown-item flex items-center justify-start gap-2 pl-5 transition-all duration-150 before:absolute before:left-0 before:top-1/2 before:h-px before:w-3 before:transition-colors before:duration-150 ${
                            isActive(sub.path)
                              ? "font-semibold text-[#FF8A3D] before:bg-[#FF8A3D]/50"
                              : "text-slate-500 before:bg-slate-100 hover:bg-[#FF8A3D]/8 hover:text-[#FF8A3D] hover:before:bg-[#FF8A3D]/30 dark:text-slate-600 dark:before:bg-slate-800 dark:hover:text-[#FF8A3D]"
                          }`}
                        >
                          <span className="whitespace-nowrap text-[13px]">{sub.name}</span>

                          {sub.pro && (
                            <span className="relative flex scale-[0.75] items-center justify-center overflow-hidden rounded-sm p-[1.5px]">
                              <span className="absolute inset-[-1000%] animate-[spin_1.5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#f59e0b_0%,#fff_25%,#fbbf24_50%,#fff_75%,#f59e0b_100%)]" />
                              <div className="relative z-10 flex items-center gap-1 rounded-sm bg-amber-400 px-2 py-0.5 text-[8px] font-sans text-slate-950 italic">
                                <Rocket size={8} fill="currentColor" />
                                <span>Addon</span>
                              </div>
                            </span>
                          )}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  ), [openSubmenu, openChild, isExpanded, isHovered, isMobileOpen, isActive, handleSubmenuToggle, handleChildToggle, isParentActive, submenuHeights]);

  return (
    <aside
      className={`
        fixed left-0 top-0 z-[100] mt-16 flex h-screen flex-col
        border-r border-slate-200 bg-white px-5
        transition-all duration-300 lg:mt-0
        dark:border-[#2A2F3A] dark:bg-[#0F1115]
        ${isExpanded || isHovered || isMobileOpen ? "w-[290px]" : "w-[90px]"}
        lg:translate-x-0 ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`flex items-center py-6 gap-2 ${!isExpanded && !isHovered ? "justify-center lg:justify-center" : "justify-start"}`}
      >
        <Link href="/" className="flex items-center gap-3">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <div className="w-30 h-12 flex-shrink-0 overflow-hidden rounded-lg">
                <DotLottieReact
                  src="/img/logo.lottie"
                  loop
                  autoplay
                  style={{ width: '130%', height: '100%' }}
                />
              </div>
              <span className="text-lg font-sans font-semibold text-slate-900 dark:text-white whitespace-nowrap">Admin</span>
            </>
          ) : (
            <div className="w-10 h-10 overflow-hidden rounded-lg">
              <DotLottieReact
                src="/img/logo.lottie"
                loop
                autoplay
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          )}
        </Link>
      </div>

      <div className="no-scrollbar flex flex-col overflow-y-auto">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 flex text-xs text-black dark:text-slate-600 ${!isExpanded && !isHovered ? "lg:justify-center" : "justify-start"}`}
              >
                {!(isExpanded || isHovered || isMobileOpen) && (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(sellerwixMenu, "sellerwix")}
            </div>
          </div>
        </nav>
      </div>

      {children}
    </aside>
  );
};

export default AppSidebar;