"use client";

import React from "react";
import { Plus, Search, RotateCcw } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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

const ProductManagement = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6">
      {/* Container chính thay cho Card */}
      <div className="bg-white rounded-md shadow-sm p-6 space-y-6">
        
        {/* --- BỘ LỌC (FILTERS) --- */}
        <div className="space-y-4">
          {/* Dòng 1: Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <Input placeholder="Sku, Name" className="bg-white" />
            <Input placeholder="Created date from" type="date" className="bg-white text-slate-500" />
            <Input placeholder="Created date to" type="date" className="bg-slate-100/50 text-slate-500" />
          </div>

          {/* Dòng 2: Selects */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Select>
              <SelectTrigger className="bg-white text-slate-500">
                <SelectValue placeholder="-- Category --" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cat1">Category 1</SelectItem>
                <SelectItem value="cat2">Category 2</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="bg-white text-slate-500">
                <SelectValue placeholder="-- Status --" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="bg-white text-slate-500">
                <SelectValue placeholder="-- Trademark status --" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="registered">Registered</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="bg-white text-slate-500">
                <SelectValue placeholder="-- Policy status --" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="violated">Violated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* --- NÚT HÀNH ĐỘNG (ACTIONS) --- */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button className="bg-[#2094f3] hover:bg-[#2094f3]/90 text-white font-medium rounded-md px-5">
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>

          <div className="flex items-center gap-3">
            <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium rounded-md px-6">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            <Button variant="outline" className="font-medium rounded-md border-slate-300 text-slate-700 hover:bg-slate-50 px-5">
              <RotateCcw className="w-4 h-4 mr-2" />
              Clear
            </Button>
          </div>
        </div>

        {/* --- BẢNG DỮ LIỆU (TABLE) --- */}
        <div className="border border-slate-200 rounded-md overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-white hover:bg-white">
                <TableHead className="w-[50px] text-center">
                  <Checkbox className="border-slate-300" />
                </TableHead>
                <TableHead className="text-xs font-bold text-slate-600 tracking-wider">NUM.</TableHead>
                <TableHead className="text-xs font-bold text-slate-600 tracking-wider">SKU</TableHead>
                <TableHead className="text-xs font-bold text-slate-600 tracking-wider">THUMB</TableHead>
                <TableHead className="text-xs font-bold text-slate-600 tracking-wider">NAME</TableHead>
                <TableHead className="text-xs font-bold text-slate-600 tracking-wider">VIEWED</TableHead>
                <TableHead className="text-xs font-bold text-slate-600 tracking-wider">PRICE</TableHead>
                <TableHead className="text-xs font-bold text-slate-600 tracking-wider">ORIGINAL PRICE</TableHead>
                <TableHead className="text-xs font-bold text-slate-600 tracking-wider">CATEGORIES</TableHead>
                <TableHead className="text-xs font-bold text-slate-600 tracking-wider">STATUS</TableHead>
                <TableHead className="text-xs font-bold text-slate-600 tracking-wider">ACTION</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={11} className="h-24 text-center text-slate-500 font-medium">
                  No records found
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      {/* --- FOOTER --- */}
      <div className="mt-6 text-sm text-slate-500 px-2">
        ©2021-2026 , made with <span className="text-red-500 animate-pulse">❤</span> by{" "}
        <span className="font-bold text-slate-600">Printerval</span>
      </div>
    </div>
  );
};

export default ProductManagement;