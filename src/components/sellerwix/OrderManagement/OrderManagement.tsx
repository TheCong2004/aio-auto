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

const OrdersManagement = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 space-y-6">
      {/* --- HEADER TITLE --- */}
      <h1 className="text-2xl font-semibold text-slate-700">
        Orders Management
      </h1>

      {/* --- FILTER SECTION --- */}
      <div className="bg-white rounded-md shadow-sm p-6 border border-slate-200/60 space-y-5">
        
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-500">Search</label>
            <Input placeholder="Search" className="bg-white border-slate-300" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-500">Orders status</label>
            <Select>
              <SelectTrigger className="bg-white border-slate-300 text-slate-500">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-500">Start Date</label>
            <Input type="date" defaultValue="2026-02-27" className="bg-white border-slate-300 text-slate-600" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-500">End Date</label>
            <Input type="date" defaultValue="2026-03-29" className="bg-white border-slate-300 text-slate-600" />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-sm font-medium text-slate-500">Fulfillment By</label>
            <Select>
              <SelectTrigger className="bg-white border-slate-300 text-slate-500">
                <SelectValue placeholder="System & Seller" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="system_seller">System & Seller</SelectItem>
                <SelectItem value="system">System Only</SelectItem>
                <SelectItem value="seller">Seller Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-2">
          <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-semibold px-8 rounded-md">
            Search
          </Button>
          <button className="text-[#7367f0] text-sm font-medium hover:underline">
            Reset filters
          </button>
        </div>
      </div>

      {/* --- TABS BỘ LỌC TRẠNG THÁI --- */}
      <div className="flex flex-wrap items-center bg-[#f1f5f9] border border-slate-200 rounded-md w-fit overflow-hidden">
        {/* Tab: All (Active) */}
        <button className="flex items-center gap-2 px-5 py-3 bg-white border-r border-slate-200 text-sm font-medium text-slate-700">
          <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-red-100 text-red-500 text-xs font-bold">
            0
          </span>
          All
        </button>
        
        {/* Tab: Pending */}
        <button className="flex items-center gap-2 px-5 py-3 border-r border-slate-200 hover:bg-slate-200/50 transition-colors text-sm font-medium text-slate-600">
          <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-red-100 text-red-500 text-xs font-bold">
            0
          </span>
          Pending
        </button>

        {/* Tab: Waiting to delivering */}
        <button className="flex items-center gap-2 px-5 py-3 border-r border-slate-200 hover:bg-slate-200/50 transition-colors text-sm font-medium text-slate-600">
          <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-red-100 text-red-500 text-xs font-bold">
            0
          </span>
          Waiting to delivering
        </button>

        {/* Tab: Delivered */}
        <button className="flex items-center gap-1.5 px-5 py-3 border-r border-slate-200 hover:bg-slate-200/50 transition-colors text-sm font-medium text-slate-600">
          <span className="text-[#7367f0] text-sm font-bold">0</span>
          Delivered
        </button>

        {/* Tab: Canceled & Returned */}
        <button className="flex items-center gap-1.5 px-5 py-3 hover:bg-slate-200/50 transition-colors text-sm font-medium text-slate-600">
          <span className="text-[#7367f0] text-sm font-bold">0</span>
          Canceled & Returned
        </button>
      </div>

      {/* --- BẢNG DỮ LIỆU (TABLE) --- */}
      <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-white hover:bg-white border-b-slate-200">
              <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-12">
                ORDER DETAILS
              </TableHead>
              <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-12">
                PRODUCTS IN ORDER
              </TableHead>
              <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-12">
                SHIPPING ADDRESS
              </TableHead>
              <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-12">
                STATUS
              </TableHead>
              <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-12">
                TOTAL
              </TableHead>
              <TableHead className="text-xs font-bold text-slate-500 uppercase tracking-wider h-12">
                ACTIONS
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={6} className="h-28 text-center text-slate-500 font-medium">
                No records found
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

    </div>
  );
};

export default OrdersManagement;