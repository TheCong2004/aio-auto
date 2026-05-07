"use client";

import React from "react";
import { Search, RotateCcw } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const SalesByProduct = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 space-y-6">
      
      {/* --- HEADER TITLE --- */}
      <h1 className="text-2xl font-semibold text-slate-700">
        Sales By Product
      </h1>

      {/* --- MAIN CONTENT CONTAINER --- */}
      <div className="bg-white rounded-md shadow-sm p-6 border border-slate-200/60">
        
        {/* --- KHU VỰC BỘ LỌC (FILTERS) --- */}
        <div className="space-y-4">
          
          {/* Inputs - Căn trái */}
          <div className="flex flex-col md:flex-row gap-4">
            <Input 
              placeholder="Sku, Name" 
              className="bg-white border-slate-300 w-full md:w-[280px]" 
            />
            <Input 
              type="date" 
              defaultValue="2026-03-22" 
              className="bg-white border-slate-300 w-full md:w-[200px] text-slate-600" 
            />
            <Input 
              type="date" 
              defaultValue="2026-03-29" 
              className="bg-white border-slate-300 w-full md:w-[200px] text-slate-600" 
            />
          </div>

          {/* Buttons - Căn phải */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium px-6 rounded-md">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            <Button variant="outline" className="border-slate-300 text-slate-700 font-medium px-5 rounded-md hover:bg-slate-50">
              <RotateCcw className="w-4 h-4 mr-2" />
              Clear
            </Button>
          </div>
        </div>

        {/* --- BẢNG DỮ LIỆU (TABLE) --- */}
        <div className="mt-8">
          <Table>
            <TableHeader>
              <TableRow className="bg-white hover:bg-white border-b border-slate-200">
                <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-10 px-0 sm:px-4">
                  SKU
                </TableHead>
                <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-10">
                  IMAGE
                </TableHead>
                <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-10">
                  NAME
                </TableHead>
                <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-10 text-right">
                  SALE
                </TableHead>
                <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-10 text-right">
                  REVENUE
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Dòng hiển thị trạng thái rỗng */}
              <TableRow className="hover:bg-transparent border-none">
                <TableCell colSpan={5} className="h-32 text-center text-slate-500 font-medium">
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

export default SalesByProduct;