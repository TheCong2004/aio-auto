"use client";

import React from "react";
import { FileText, Link2, Trash2, PlusCircle, Lightbulb, Layout } from "lucide-react";

import { Button } from "@/components/ui/button";

const CustomPage = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-4 md:p-6 space-y-6">
      
      {/* --- TOP BAR TITLE --- */}
      <div className="bg-white rounded-md shadow-sm border border-slate-200/80 p-4">
        <h1 className="text-lg font-bold text-slate-600">
          công&apos;s <span className="font-normal text-slate-500">custom page</span>
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        
        {/* --- LEFT SIDEBAR: PAGE LIST --- */}
        <div className="w-full lg:w-[300px] shrink-0 bg-white rounded-md shadow-sm border border-slate-200/80 overflow-hidden min-h-[400px]">
          {/* Tab Header */}
          <div className="border-b border-slate-100">
            <div className="w-fit px-6 py-3 border-b-2 border-[#7367f0] text-[#7367f0] text-sm font-medium">
              Page list
            </div>
          </div>

          <div className="p-4 space-y-6">
            {/* Page Item */}
            <div className="group flex items-center justify-between py-2 px-2 hover:bg-slate-50 rounded-md transition-colors">
              <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                <span className="text-slate-300">------</span>
                <FileText className="w-4 h-4" />
                <span className="font-medium">Home</span>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Status Dot */}
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                {/* Action Icons */}
                <button className="text-slate-400 hover:text-[#7367f0]">
                  <Link2 className="w-4 h-4" />
                </button>
                <button className="text-slate-400 hover:text-red-500">
                  <Trash2 className="w-4 h-4" />
                </button>
                <button className="text-slate-400 hover:text-[#7367f0]">
                  <PlusCircle className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Add New Page Button */}
            <Button 
              variant="outline" 
              className="w-fit border-[#7367f0] text-[#7367f0] hover:bg-[#7367f0] hover:text-white transition-all text-xs font-medium px-4 h-9 rounded-md"
            >
              Add new page
            </Button>
          </div>
        </div>

        {/* --- RIGHT CONTENT: HERO SECTION --- */}
        <div className="flex-1 bg-white rounded-md shadow-sm border border-slate-200/80 overflow-hidden">
          <div className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
            
            {/* Left: Text Content */}
            <div className="flex-1 space-y-6 text-center md:text-left">
              <div className="space-y-2">
                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight">
                  Creating A Page <br />
                  For Your Store
                </h2>
                <p className="text-slate-400 text-base md:text-lg font-medium">
                  Create a page for your store to attract even more customers.
                </p>
              </div>

              <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium px-8 h-12 rounded-md shadow-md shadow-[#7367f0]/20 flex items-center gap-2 mx-auto md:mx-0">
                <Lightbulb className="w-5 h-5 fill-white/20" />
                Create now
              </Button>
            </div>

            {/* Right: Illustration Placeholder */}
            <div className="flex-1 w-full max-w-[450px] aspect-square relative flex items-center justify-center">
              {/* Ở đây bạn có thể thay bằng thẻ <img> trỏ đến file ảnh minh họa của bạn.
                Hiện tại mình dùng icon Layout để mô phỏng 
              */}
              <div className="w-full h-full bg-slate-50 rounded-full absolute opacity-50 scale-90"></div>
              <Layout className="w-40 h-40 text-[#7367f0] opacity-20 relative z-10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs text-slate-300 font-medium italic">[ Illustration Area ]</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CustomPage;