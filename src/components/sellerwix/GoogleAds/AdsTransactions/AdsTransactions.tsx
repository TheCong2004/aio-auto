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

const TransactionHistory = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 md:p-10 flex justify-center">
      
      {/* --- MAIN CARD CONTAINER --- */}
      <div className="bg-white rounded-md shadow-sm border border-slate-200/80 w-full max-w-7xl p-6 md:p-8 space-y-6">
        
        {/* --- HEADER TITLE --- */}
        <h1 className="text-lg font-semibold text-slate-600">
          List of transaction history
        </h1>

        {/* --- FILTER SECTION --- */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          
          {/* Status Select */}
          <Select defaultValue="all">
            <SelectTrigger className="bg-white border-slate-200 h-10 w-full sm:w-[220px] text-slate-500">
              <SelectValue placeholder="All status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>

          {/* Date 'From' Input */}
          <Input 
            placeholder="From" 
            className="bg-white border-slate-200 h-10 w-full sm:w-[220px] placeholder:text-slate-400"
          />

          {/* Date 'To' Input */}
          <Input 
            placeholder="To" 
            className="bg-white border-slate-200 h-10 w-full sm:w-[220px] placeholder:text-slate-400"
          />

          {/* Search Button */}
          <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium px-8 h-10 rounded-md shadow-sm w-full sm:w-auto">
            Search
          </Button>
          
        </div>

        {/* --- BẢNG DỮ LIỆU (TABLE) --- */}
        <div className="w-full pt-2">
          {/* Chú ý: Không bọc border cho cả Table để giống ảnh gốc (chỉ có vạch kẻ dưới Header) */}
          <Table>
            <TableHeader>
              <TableRow className="bg-white hover:bg-white border-b border-slate-300">
                <TableHead className="w-[50px] text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                  #
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                  TRANSACTION ID
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                  PAYMENT AMOUNT
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                  PAYER EMAIL
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                  STATUS
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                  PAYMENT TIME
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12 text-right">
                  CREATED AT
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Dòng hiển thị trạng thái rỗng */}
              <TableRow className="hover:bg-transparent border-none">
                <TableCell colSpan={7} className="h-24 text-center text-slate-500 font-medium">
                  No transaction found
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

      </div>
    </div>
  );
};

export default TransactionHistory;