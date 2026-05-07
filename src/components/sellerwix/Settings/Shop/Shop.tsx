"use client";

import React from "react";
import { Camera, Store, Globe, Info, Save } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea"; // Nếu bạn đã cài textarea
import { AspectRatio } from "@/components/ui/aspect-ratio";

const ShopSetting = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 md:p-10 space-y-6">
      
      {/* --- HEADER --- */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-slate-700 flex items-center gap-2">
          <Store className="w-6 h-6 text-[#7367f0]" />
          Shop Configuration
        </h1>
      </div>

      <div className="max-w-5xl space-y-6">
        
        {/* --- KHỐI 1: HÌNH ẢNH SHOP (VISUALS) --- */}
        <div className="bg-white rounded-md shadow-sm border border-slate-200/80 overflow-hidden">
          <div className="p-1 bg-slate-50 border-b border-slate-100 flex items-center px-6 py-3">
            <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Shop Appearance</span>
          </div>
          
          <div className="p-6 space-y-8">
            {/* Cover Image */}
            <div className="space-y-3">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                Shop Cover (Recommended: 1200x300)
              </label>
              <div className="relative group cursor-pointer">
                <AspectRatio ratio={16 / 4} className="bg-slate-100 rounded-lg overflow-hidden border-2 border-dashed border-slate-200 flex items-center justify-center hover:border-[#7367f0]/50 transition-colors">
                  <div className="text-center space-y-2">
                    <Camera className="w-8 h-8 text-slate-300 mx-auto" />
                    <p className="text-xs text-slate-400">Click to upload cover image</p>
                  </div>
                </AspectRatio>
              </div>
            </div>

            {/* Logo & Basic Info */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="space-y-3 shrink-0">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Shop Logo</label>
                <div className="w-32 h-32 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center relative group cursor-pointer hover:border-[#7367f0]/50">
                  <Camera className="w-6 h-6 text-slate-300" />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                </div>
              </div>

              <div className="flex-1 w-full space-y-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Shop Name (*)</label>
                  <Input defaultValue="công's store" className="h-10 border-slate-200 focus:ring-[#7367f0]" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Shop Headline</label>
                  <Input placeholder="e.g. Best custom t-shirts in town" className="h-10 border-slate-200" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- KHỐI 2: THÔNG TIN CHI TIẾT --- */}
        <div className="bg-white rounded-md shadow-sm border border-slate-200/80 p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Support Email</label>
              <Input defaultValue="thecong2610@gmail.com" className="h-10 border-slate-200" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                Store URL <Globe className="w-3 h-3 text-slate-400" />
              </label>
              <div className="flex items-center">
                <span className="h-10 px-3 bg-slate-50 border border-r-0 border-slate-200 rounded-l-md text-sm text-slate-400 flex items-center">
                  printerval.com/shop/
                </span>
                <Input defaultValue="cong" className="h-10 rounded-l-none border-slate-200 focus:ring-[#7367f0]" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">About Store</label>
            <Textarea 
              placeholder="Tell your customers about your shop story..." 
              className="min-h-[120px] border-slate-200 focus:ring-[#7367f0]" 
            />
          </div>
        </div>

        {/* --- KHỐI 3: NÚT LƯU --- */}
        <div className="bg-white rounded-md shadow-sm border border-slate-200/80 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[#7367f0] bg-[#7367f0]/5 px-4 py-2 rounded-md border border-[#7367f0]/10">
            <Info className="w-4 h-4" />
            <span className="text-xs font-medium">Any changes will be live immediately on your public store page.</span>
          </div>
          <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white px-10 h-11 rounded-md shadow-md shadow-[#7367f0]/20 flex items-center gap-2 w-full md:w-auto">
            <Save className="w-4 h-4" />
            Save Configuration
          </Button>
        </div>

      </div>

      {/* FOOTER CỐ ĐỊNH NHƯ CÁC TRANG TRƯỚC */}
      <div className="mt-8 text-xs text-slate-400 text-center">
        ©2021-2026 , made with <span className="text-red-500 animate-pulse">❤</span> by <span className="font-bold text-slate-500">Printerval</span>
      </div>
    </div>
  );
};

export default ShopSetting;