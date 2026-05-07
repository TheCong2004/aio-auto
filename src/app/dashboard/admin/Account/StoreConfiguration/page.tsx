"use client";

import React from "react";
import { User, CreditCard, List, Truck, Info, ChevronRight } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const StoreConfiguration = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 md:p-10 flex justify-center">
      <div className="w-full max-w-5xl space-y-6">
        
        {/* --- HEADER --- */}
        <h1 className="text-2xl font-semibold text-slate-700">
          Store Configuration
        </h1>

        {/* --- TABS NAVIGATION --- */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Active Tab */}
          <button className="flex items-center gap-2 px-5 py-2.5 bg-[#7367f0] text-white text-sm font-medium rounded-md shadow-sm transition-colors">
            <User className="w-4 h-4" />
            Profile
          </button>
          
          {/* Inactive Tabs */}
          <button className="flex items-center gap-2 px-5 py-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-200/50 text-sm font-medium rounded-md transition-colors">
            <CreditCard className="w-4 h-4" />
            Payment
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-200/50 text-sm font-medium rounded-md transition-colors">
            <List className="w-4 h-4" />
            Listings
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-200/50 text-sm font-medium rounded-md transition-colors">
            <Truck className="w-4 h-4" />
            Shipping
          </button>
        </div>

        {/* --- MAIN FORM CARD --- */}
        <div className="bg-white rounded-md shadow-sm border border-slate-200/80">
          
          {/* Card Header */}
          <div className="p-6 md:p-8 border-b border-slate-100">
            <h2 className="text-[17px] font-semibold text-slate-700 mb-1">
              Personal Information
            </h2>
            <p className="text-sm text-slate-500">
              You can inject a little more personality into your profile and help people recognize you across Printerval by uploading an avatar (an image, photo or other graphic icon of &quot;you&quot;).
            </p>
          </div>

          {/* Card Body (Form) */}
          <div className="p-6 md:p-8 space-y-6">
            
            {/* Name (Full width) */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                NAME (*)
              </label>
              <Input defaultValue="công" className="bg-white border-slate-200 h-10 focus-visible:ring-[#7367f0]" />
            </div>

            {/* Email & URL (2 Columns, Disabled) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  EMAIL (*)
                </label>
                <Input 
                  defaultValue="thecong2610@gmail.com" 
                  readOnly 
                  className="bg-slate-100/70 text-slate-500 border-slate-200 h-10 focus-visible:ring-0 cursor-not-allowed" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  URL (*)
                </label>
                <Input 
                  defaultValue="cong" 
                  readOnly 
                  className="bg-slate-100/70 text-slate-500 border-slate-200 h-10 focus-visible:ring-0 cursor-not-allowed" 
                />
              </div>
            </div>

            {/* Phone & Address (2 Columns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  PHONE
                </label>
                <Input placeholder="Phone" className="bg-white border-slate-200 h-10 focus-visible:ring-[#7367f0] placeholder:text-slate-400" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  ADDRESS
                </label>
                <Input 
                  defaultValue="thecong2610@gmail.com" 
                  className="bg-white border-slate-200 h-10 focus-visible:ring-[#7367f0]" 
                />
              </div>
            </div>

            {/* Zip Code & Country (2 Columns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  ZIP CODE
                </label>
                <Input defaultValue="231465" className="bg-white border-slate-200 h-10 focus-visible:ring-[#7367f0]" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  COUNTRY
                </label>
                <Select>
                  <SelectTrigger className="bg-white border-slate-200 h-10 text-slate-500 focus:ring-[#7367f0]">
                    <SelectValue placeholder="Select Country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vn">Vietnam</SelectItem>
                    <SelectItem value="us">United States</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* BIO (Textarea) */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                BIO
              </label>
              <textarea 
                defaultValue="sadasdasd"
                className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#7367f0] resize-y"
              />
            </div>

            {/* DESCRIPTION (Textarea) */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                DESCRIPTION
              </label>
              <textarea 
                placeholder="Desscription"
                className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#7367f0] resize-y"
              />
            </div>

          </div>

          {/* Card Footer (Actions) */}
          <div className="p-6 md:p-8 border-t border-slate-100 bg-[#fcfcfd] rounded-b-md space-y-4">
            
            {/* Warning Message */}
            <div className="flex items-center gap-1.5 text-[#ff4d4f] text-sm font-medium">
              <Info className="w-4 h-4 fill-[#ff4d4f] text-white" />
              The data will be saved after you press the next step.
            </div>

            {/* Submit Button */}
            <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium px-6 h-10 rounded-md shadow-sm transition-colors">
              Next Step <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
            
          </div>

        </div>
      </div>
    </div>
  );
};

export default StoreConfiguration;