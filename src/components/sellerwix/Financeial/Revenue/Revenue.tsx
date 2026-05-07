"use client";

import React from "react";
import { Home, List } from "lucide-react";

const RevenueReport = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 space-y-6">
      
      {/* --- HEADER TITLE --- */}
      <h1 className="text-2xl font-semibold text-slate-700">
        Revenue Report
      </h1>

      {/* --- TOP SECTION: INFO CARD --- */}
      <div className="bg-white rounded-md shadow-sm border border-slate-200/60 p-6 flex flex-col lg:flex-row gap-8">
        
        {/* Left Column: Rules */}
        <div className="flex-[5]">
          <h2 className="text-lg font-medium text-slate-600 mb-4">
            When do I get paid?
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-500">
            <li>The Payment Threshold requires least $20 (£20 or €20).</li>
            <li>Payments are calculated monthly and sent on the 15th of the following month.</li>
            <li>Available balance is the amount you are eligible to receive (When the order is completed).</li>
            <li>Revenue paid during the month must be available and have a finished date within that month.</li>
            <li>You will not be charged commission if your order is returned or remade.</li>
            <li>The orders created more than 30 days ago from the current time will be changed to the status of AVAILABLE.</li>
            <li>If the orders that have already been paid for are later canceled or returned, we will reclaim the corresponding amount in your next payment cycle.</li>
          </ul>
        </div>

        {/* Vertical Divider */}
        <div className="hidden lg:block w-px bg-slate-200 shrink-0"></div>

        {/* Right Column: Payment Status */}
        <div className="flex-[4] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-medium text-slate-600">
              Expect your next Payment Period.
            </h2>
            <span className="text-xs text-slate-400">
              Pay at: 2026-04-15
            </span>
          </div>

          <div className="flex justify-between items-start mt-2">
            <div>
              <p className="text-sm text-slate-400 mb-1">From - To (date)</p>
              <p className="text-2xl font-medium text-slate-600">01/03 - 31/03</p>
            </div>
            <div>
              <p className="text-sm text-slate-400 mb-1">Payment</p>
              <p className="text-2xl font-medium text-slate-600">--</p>
            </div>
            <div>
              <p className="text-sm text-slate-400 mb-1">Status</p>
              <p className="text-2xl font-medium text-[#ff4d4f]">Not achieve</p>
            </div>
          </div>
        </div>

      </div>

      {/* --- BOTTOM SECTION: CHART & TABS --- */}
      <div className="bg-white rounded-md shadow-sm border border-slate-200/60 flex flex-col overflow-hidden">
        
        {/* Tabs Header */}
        <div className="flex bg-[#f1f5f9] border-b border-slate-200/60">
          <button className="flex-1 flex items-center justify-center gap-2 bg-white py-3.5 text-sm font-medium text-slate-700">
            <Home className="w-4 h-4" /> Overview
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-medium text-slate-500 hover:bg-slate-200/50 transition-colors">
            <List className="w-4 h-4" /> Details
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          <h3 className="text-[15px] font-bold text-slate-800 mb-8">
            Statistics of revenue paid by period (Last 6 periods)
          </h3>

          {/* Fake Chart Area */}
          <div className="relative h-[450px] w-full flex flex-col pb-10 px-8">
            
            {/* Y-Axis Left (Total Revenue) */}
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 text-xs text-slate-500 tracking-wide"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              Total Revenue (USD)
            </div>

            {/* Y-Axis Right (Total Sales & Total Orders) */}
            <div 
              className="absolute right-0 top-1/2 -translate-y-1/2 text-xs text-slate-500 tracking-wide flex gap-8"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              <span>Total Sales</span>
              <span>Total Orders</span>
            </div>

            {/* Empty space for actual chart canvas */}
            <div className="flex-1 w-full"></div>

            {/* X-Axis Line (Bottom border) */}
            <div className="border-b border-slate-700 w-full mb-4"></div>

            {/* Legend */}
            <div className="flex justify-center gap-6 mt-2">
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <div className="flex items-center w-6 justify-center relative">
                  <div className="w-full h-[2px] bg-[#2196f3] absolute"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2196f3] z-10"></div>
                </div>
                Total Revenue
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <div className="flex items-center w-6 justify-center relative">
                  <div className="w-full h-[2px] bg-[#673ab7] absolute"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#673ab7] z-10"></div>
                </div>
                Total Sales
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <div className="flex items-center w-6 justify-center relative">
                  <div className="w-full h-[2px] bg-[#00e676] absolute"></div>
                  <div className="w-2.5 h-2.5 bg-[#00e676] z-10"></div> {/* Square */}
                </div>
                Total Orders
              </div>
            </div>

            {/* Highcharts Watermark */}
            <div className="absolute bottom-1 right-2 text-[10px] text-slate-400 cursor-pointer hover:text-slate-600 transition-colors">
              Highcharts.com
            </div>
            
          </div>
        </div>

      </div>

    </div>
  );
};

export default RevenueReport;