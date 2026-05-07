"use client";

import React from "react";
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

const ProfitAdsIssues = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 space-y-6">
      
      {/* --- HEADER TITLE --- */}
      <h1 className="text-2xl font-semibold text-slate-700">
        Profit Ads issues
      </h1>

      {/* --- ACTION BAR (SEARCH) --- */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <Input 
          placeholder="Product name" 
          className="bg-white border-slate-200 w-full sm:w-[320px] h-10 placeholder:text-slate-400"
        />
        <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium px-8 h-10 rounded-md shadow-sm">
          Search
        </Button>
      </div>

      {/* --- BẢNG DỮ LIỆU (TABLE) --- */}
      <div className="bg-white rounded-md shadow-sm border border-slate-200/80 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-white hover:bg-white border-b border-slate-200">
              <TableHead className="w-[60px] text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12 text-center">
                #
              </TableHead>
              <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                PRODUCT NAME
              </TableHead>
              <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                SKU CODE
              </TableHead>
              <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12">
                NOTE
              </TableHead>
              <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-12 text-right pr-6">
                CREATED AT
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="hover:bg-transparent border-none">
              <TableCell colSpan={5} className="h-24 text-center text-slate-500 font-medium">
                No records found
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

    </div>
  );
};

export default ProfitAdsIssues;