"use client";

import React from "react";
import { Settings, SquarePen, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

const DesignManagement = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 space-y-6">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-slate-700">
          Design Management
        </h1>
        
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" className="text-slate-700 border-slate-300 font-medium">
            Select template
            <Settings className="w-4 h-4 ml-2" />
          </Button>
          
          <Button variant="outline" className="text-[#7367f0] border-[#7367f0]/30 bg-[#7367f0]/5 hover:bg-[#7367f0]/10 hover:text-[#7367f0] font-medium">
            Quick edit
            <SquarePen className="w-4 h-4 ml-2" />
          </Button>
          
          <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium">
            Add new design
            <Plus className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* --- BANNER THÔNG BÁO --- */}
      <div className="bg-[#f2f0fc] border border-[#e5e2f9] rounded-lg p-5">
        <h2 className="text-lg font-medium text-slate-700 mb-2">
          Quickly configure new products
        </h2>
        <div className="space-y-1 text-sm text-slate-600">
          <p>
            Choose your own product templates to boost your sales and captivate your customers!{" "}
            <a href="#" className="text-[#7367f0] hover:underline">Here</a>
          </p>
          <p>
            Are your designs enabled for sale on all the latest new products? If not, just select a few designs and click &quot;Make public&quot;. Give it a shot and see how easy it is now.
          </p>
        </div>
      </div>

      {/* --- THANH TÌM KIẾM & CHECKBOX --- */}
      <div className="flex items-center gap-4">
        {/* Khung chứa checkbox riêng biệt */}
        <div className="flex items-center justify-center w-10 h-10 bg-white border border-slate-200 rounded-md shrink-0">
          <Checkbox className="border-slate-300" />
        </div>
        
        {/* Ô input tìm kiếm */}
        <div className="flex-1">
          <Input 
            placeholder="Search your designs" 
            className="bg-white border-slate-200 h-10 w-full"
          />
        </div>
      </div>

      {/* --- DANH SÁCH (TRẠNG THÁI RỖNG) --- */}
      <div className="bg-white border border-slate-200 rounded-md py-4 flex items-center justify-center shadow-sm">
        <span className="text-sm text-slate-500">
          No design found
        </span>
      </div>

    </div>
  );
};

export default DesignManagement;