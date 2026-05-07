"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const GoogleAdsRegister = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 md:p-10 flex justify-center">
      
      {/* --- MAIN CONTAINER --- */}
      <div className="bg-white rounded-md shadow-sm border border-slate-200/80 w-full max-w-6xl overflow-hidden">
        
        {/* --- TOP SECTION: OPTION CARDS --- */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Printerval */}
          <div className="border border-slate-200 rounded-lg p-6 hover:border-[#7367f0]/50 hover:shadow-sm transition-all cursor-pointer">
            {/* Fake Printerval Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-8 h-8 rounded-full border-[3px] border-[#ff7a00] flex items-center justify-center shrink-0">
                <div className="absolute w-full h-[3px] bg-[#ff7a00] rotate-45"></div>
                <div className="absolute w-full h-[3px] bg-[#ff7a00] -rotate-45"></div>
              </div>
              <div className="text-2xl font-bold tracking-tight text-[#003c71]">
                Printerval <span className="font-serif italic text-black font-medium tracking-normal text-3xl">Seller</span>
              </div>
            </div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">
              Managed by Printerval
            </h3>
            <p className="text-sm text-slate-500">
              Suitable for sellers who want Printerval to set up and optimize their ads.
            </p>
          </div>

          {/* Card 2: Google Ads */}
          <div className="border border-slate-200 rounded-lg p-6 hover:border-[#7367f0]/50 hover:shadow-sm transition-all cursor-pointer">
            {/* Fake Google Ads Logo */}
            <div className="text-3xl font-medium tracking-tighter mb-4 flex items-center gap-1">
              <span>
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#EA4335]">o</span>
                <span className="text-[#FBBC05]">o</span>
                <span className="text-[#4285F4]">g</span>
                <span className="text-[#34A853]">l</span>
                <span className="text-[#EA4335]">e</span>
              </span>
              <span className="text-slate-600 font-normal text-3xl ml-1">Ads</span>
            </div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">
              Self-Managed
            </h3>
            <p className="text-sm text-slate-500">
              Ideal for experienced sellers or those who enjoy exploring Google Ads features
            </p>
          </div>

        </div>

        {/* --- DIVIDER --- */}
        <div className="border-t border-slate-200/80"></div>

        {/* --- BOTTOM SECTION: FORM & NOTE --- */}
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-5 gap-10">
          
          {/* Left: Form Area (Chiếm 3 cột) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Form Header */}
            <div className="flex items-baseline gap-2">
              <h2 className="text-2xl font-semibold text-slate-700">Register</h2>
              <span className="text-sm text-slate-500 font-medium">Google ads</span>
            </div>

            {/* Input Group: Advertising Method */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">
                ADVERTISING METHOD
              </label>
              <Select defaultValue="managed">
                <SelectTrigger className="bg-white border-slate-200 h-10 w-full text-slate-600">
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="managed">Managed by Printerval</SelectItem>
                  <SelectItem value="self">Self-Managed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Input Group: Budget */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">
                ADVERTISING BUDGET
              </label>
              {/* Custom Input có dấu $ bên trong */}
              <div className="flex items-center border border-slate-200 rounded-md bg-white overflow-hidden h-10 px-3 focus-within:ring-2 focus-within:ring-slate-200 focus-within:border-slate-400 transition-colors">
                <span className="text-slate-500 mr-2 border-r border-slate-200 pr-3 py-1 font-medium">
                  $
                </span>
                <input
                  type="text"
                  defaultValue="0"
                  className="flex-1 outline-none text-slate-700 bg-transparent text-sm w-full"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium px-8 h-10 rounded-md">
              Register
            </Button>

          </div>

          {/* Right: Note Area (Chiếm 2 cột) */}
          <div className="lg:col-span-2">
            <div className="bg-[#eeecfc] rounded-lg p-6 h-full">
              <h3 className="text-[#6d5dfc] text-lg font-semibold mb-3">
                Note !
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-[#7a6cf8] leading-relaxed">
                <li>
                  The minimum budget a booth can charge to run ads is from $10.
                </li>
                <li>
                  The money that the store has paid will be refunded immediately after the store wants to stop advertising on Google Ads.
                </li>
                <li>
                  Products pushed to Google Ads Feeds must meet the criteria approved by Printerval.
                </li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default GoogleAdsRegister;