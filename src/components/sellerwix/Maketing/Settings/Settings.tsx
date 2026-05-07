"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Settings = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 md:p-10 space-y-6">
      
      {/* --- HEADER TITLE --- */}
      <h1 className="text-2xl font-semibold text-slate-700">
        Settings
      </h1>

      {/* --- CÁC KHỐI CÀI ĐẶT (PANELS) --- */}
      <div className="max-w-5xl space-y-4">
        
        {/* PANEL 1: FACEBOOK PIXEL */}
        <div className="bg-white rounded-md shadow-sm border border-slate-200/80 p-6 md:p-8 space-y-6">
          {/* Tiêu đề khối */}
          <h2 className="text-[17px] font-semibold text-slate-700">
            Facebook
          </h2>

          {/* Khu vực Input */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              PIXEL ID
            </label>
            <Input 
              placeholder="Enter your pixel ID" 
              className="bg-white border-slate-200 h-10 w-full text-slate-600 placeholder:text-slate-400"
            />
            <p className="text-xs text-slate-400 mt-1">
              We&apos;ll never share your details with anyone else.
            </p>
          </div>
        </div>

        {/* PANEL 2: ACTION BUTTON */}
        <div className="bg-white rounded-md shadow-sm border border-slate-200/80 p-6 md:p-8">
          <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium px-8 h-10 rounded-md">
            Save
          </Button>
        </div>

      </div>

    </div>
  );
};

export default Settings;