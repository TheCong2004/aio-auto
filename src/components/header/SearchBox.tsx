"use client";

import React, { useState } from "react";
import { Search, X } from "lucide-react";

interface SearchBoxProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({
  placeholder = "Tìm kiếm...",
  onSearch,
}) => {
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    onSearch?.(e.target.value);
  };

  const handleClear = () => {
    setQuery("");
    onSearch?.("");
  };

  return (
    <div className="relative hidden sm:block">
      {/* Search Input - Always Visible */}
      <div className="flex items-center gap-2 w-64 bg-white dark:bg-[#2A2F3A] border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 transition-all duration-300 hover:border-[#FF8A3D] dark:hover:border-[#FF8A3D]">
        <Search
          size={18}
          className={`transition-colors flex-shrink-0 ${
            query ? "text-[#FF8A3D]" : "text-slate-400 hover:text-[#FF8A3D]"
          }`}
        />

        <input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={handleSearch}
          className="flex-1 bg-transparent outline-none text-[13px] font-sans font-semibold text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
        />

        {query && (
          <button
            onClick={handleClear}
            className="text-slate-400 hover:text-[#FF8A3D] transition-colors flex-shrink-0"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Search Results Dropdown (optional) */}
      {query && (
        <div className="absolute top-full mt-2 left-0 right-0 bg-white dark:bg-[#2A2F3A] border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-50">
          <div className="p-3 max-h-64 overflow-y-auto">
            <p className="text-[12px] font-sans font-semibold text-slate-500 dark:text-slate-400 px-2 py-1.5">
              Kết quả tìm kiếm cho "{query}"
            </p>

            {/* Example results */}
            <div className="space-y-1">
              {["Dash board", "Settings", "Profile", "Help"].map((item, i) => (
                <button
                  key={i}
                  className="w-full text-left px-3 py-2 text-[13px] font-sans font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#FF8A3D]/8 dark:hover:bg-[#FF8A3D]/10 rounded transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBox;
