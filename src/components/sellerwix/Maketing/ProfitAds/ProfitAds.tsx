"use client";

import React from "react";
import { Loader2, Settings } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const AdvertisedProducts = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 space-y-6">
      
      {/* --- HEADER TITLE --- */}
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-semibold text-slate-700">
          Advertised Products
        </h1>
        {/* Icon loading xoay nhẹ bên cạnh tiêu đề */}
        <Loader2 className="w-5 h-5 text-[#7367f0] animate-spin" />
      </div>

      {/* --- TOP CONTROLS --- */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        {/* Left: Tabs Button Group */}
        <div className="inline-flex rounded-md border border-[#7367f0] overflow-hidden shadow-sm">
          <button className="px-6 py-1.5 text-sm font-medium bg-[#7367f0] text-white transition-colors">
            All
          </button>
          <button className="px-6 py-1.5 text-sm font-medium bg-white text-[#7367f0] border-l border-[#7367f0] hover:bg-slate-50 transition-colors">
            Active
          </button>
          <button className="px-6 py-1.5 text-sm font-medium bg-white text-[#7367f0] border-l border-[#7367f0] hover:bg-slate-50 transition-colors">
            Pending
          </button>
        </div>

        {/* Right: Budget Settings */}
        <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
          Budget: %
          <button className="w-6 h-6 rounded-full bg-[#7367f0] flex items-center justify-center hover:bg-[#7367f0]/90 transition-colors shadow-sm">
            <Settings className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      </div>

      {/* --- MAIN CARD --- */}
      <div className="bg-white rounded-md shadow-sm border border-slate-200/80 overflow-hidden">
        
        {/* Action Toolbar */}
        <div className="p-4 md:p-6 pb-4">
          <div className="inline-flex items-center rounded-md border border-[#a8aaee] overflow-hidden bg-white shadow-sm">
            
            {/* Checkbox Box */}
            <div className="px-3.5 h-9 flex items-center justify-center border-r border-[#a8aaee] bg-white">
              <Checkbox className="border-slate-300" />
            </div>
            
            {/* Select Dropdown */}
            <Select defaultValue="on">
              <SelectTrigger className="h-9 w-[150px] border-0 rounded-none shadow-none focus:ring-0 text-slate-500 bg-white">
                <SelectValue placeholder="Turn ad ON" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="on">Turn ad ON</SelectItem>
                <SelectItem value="off">Turn ad OFF</SelectItem>
              </SelectContent>
            </Select>

            {/* Update Button */}
            <Button 
              variant="ghost" 
              className="h-9 rounded-none border-l border-[#a8aaee] text-[#867df2] font-medium px-6 hover:bg-slate-50 hover:text-[#7367f0]"
            >
              Update
            </Button>
            
          </div>
        </div>

        {/* Table */}
        <div className="w-full">
          <Table>
            <TableHeader>
              <TableRow className="bg-white hover:bg-white border-y border-slate-200">
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12 px-6">
                  PRODUCT
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                  VIEWS
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                  CLICKS
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                  CLICK RATE
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                  AD ON/OFF
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="hover:bg-transparent border-none">
                <TableCell colSpan={5} className="h-40 text-center text-slate-500 font-medium">
                  No records found
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

      </div>

    </div>
  );
};

export default AdvertisedProducts;