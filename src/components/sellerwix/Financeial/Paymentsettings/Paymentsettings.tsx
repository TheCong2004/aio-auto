"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Paymentsettings = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 md:p-10">
      
      {/* --- HEADER --- */}
      <div className="mb-6 space-y-2">
        <h1 className="text-2xl font-semibold text-slate-700">
          Accept Payments
        </h1>
        <p className="text-sm text-slate-500">
          This is where you can add and delete the payment options you have to buy and sell on Printerval.
        </p>
      </div>

      {/* --- PAYMENT OPTIONS CONTAINER --- */}
      <div className="space-y-4 max-w-5xl">
        
        {/* PANEL 1: PAYPAL */}
        <div className="bg-white p-6 rounded-md shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Logo Box */}
          <div className="w-[88px] h-[88px] border border-slate-200 rounded-xl flex items-center justify-center shrink-0 bg-white">
            {/* Fake Paypal Logo */}
            <span className="text-4xl font-black italic text-[#003087] tracking-tighter">
              P<span className="text-[#009cde] -ml-4">P</span>
            </span>
          </div>
          
          {/* Input Area */}
          <div className="flex-1 w-full space-y-2">
            <label className="text-sm font-semibold text-slate-700 block">
              Paypal
            </label>
            <Input 
              placeholder="Paypal email" 
              className="bg-white border-slate-200 w-full sm:max-w-md h-10 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* PANEL 2: PINGPONG */}
        <div className="bg-white p-6 rounded-md shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Logo Box */}
          <div className="w-[88px] h-[88px] border border-slate-200 rounded-xl flex items-center justify-center shrink-0 bg-white">
            {/* Fake PingPong Logo */}
            <span className="text-[#00b0f0] font-bold text-sm tracking-tight">
              pingpong
            </span>
          </div>
          
          {/* Input Area */}
          <div className="flex-1 w-full space-y-2">
            <label className="text-sm font-semibold text-slate-700 block">
              PingPong
            </label>
            <Input 
              placeholder="PingPong email" 
              className="bg-white border-slate-200 w-full sm:max-w-md h-10 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* PANEL 3: ACTION BUTTON */}
        <div className="bg-white p-6 rounded-md shadow-sm border border-slate-100 flex items-center">
          <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium px-8 py-2.5 h-auto rounded-md">
            Save
          </Button>
        </div>

      </div>
      
    </div>
  );
};

export default Paymentsettings;