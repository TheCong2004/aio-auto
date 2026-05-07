"use client";

import React from "react";
import { Input } from "@/components/ui/input";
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

const PaymentHistoryReport = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 space-y-6">
      
      {/* --- HEADER TITLE --- */}
      <h1 className="text-xl md:text-2xl font-semibold text-slate-700">
        Payment History Report
      </h1>

      {/* --- KHU VỰC BỘ LỌC (FILTERS) --- */}
      {/* Nằm trực tiếp trên nền xám, không có Card bọc ngoài */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        
        {/* Input: Search */}
        <Input 
          placeholder="Search by code" 
          className="bg-white border-slate-200 w-full md:w-[260px] h-10 placeholder:text-slate-400" 
        />
        
        {/* Input: Start Date */}
        <Input 
          type="date" 
          defaultValue="2026-02-28" 
          className="bg-white border-slate-200 w-full md:w-[180px] h-10 text-slate-600" 
        />
        
        {/* Input: End Date */}
        <Input 
          type="date" 
          defaultValue="2026-03-30" 
          className="bg-white border-slate-200 w-full md:w-[180px] h-10 text-slate-600" 
        />
        
        {/* Select: Status/Type */}
        <Select defaultValue="all">
          <SelectTrigger className="bg-white border-slate-200 w-full md:w-[160px] h-10 text-slate-500">
            <SelectValue placeholder="ALL" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">ALL</SelectItem>
            <SelectItem value="completed">COMPLETED</SelectItem>
            <SelectItem value="pending">PENDING</SelectItem>
          </SelectContent>
        </Select>

        {/* Button: Search */}
        <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium h-10 px-6 w-full md:w-auto rounded-md shadow-sm">
          Search
        </Button>

      </div>

      {/* --- BẢNG DỮ LIỆU (TABLE) --- */}
      <div className="bg-white shadow-sm border border-slate-200/60 rounded-md overflow-hidden mt-2">
        <Table>
          <TableHeader>
            <TableRow className="bg-white hover:bg-white border-b border-slate-100">
              <TableHead className="w-[60px] text-xs font-bold text-slate-500 uppercase tracking-wider h-12 text-center">
                #
              </TableHead>
              <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-12">
                CODE
              </TableHead>
              <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-12">
                AMOUNT
              </TableHead>
              <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-12">
                PAYMENT STATUS
              </TableHead>
              <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-12">
                PAYMENT DATE
              </TableHead>
              <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-12">
                CREATED AT
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Trạng thái rỗng */}
            <TableRow className="hover:bg-transparent border-none">
              <TableCell colSpan={6} className="h-20 text-center text-slate-500 font-medium">
                No records found
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

    </div>
  );
};

export default PaymentHistoryReport;