"use client";

import React from "react";
import { Search, RotateCcw } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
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

const DomainManagement = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 space-y-6">
      
      {/* --- MAIN CARD --- */}
      <div className="bg-white rounded-md shadow-sm border border-slate-200/60 p-6 space-y-8">
        
        {/* FILTERS AREA */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-4 w-full">
            <Input 
              placeholder="Domain" 
              className="bg-white border-slate-200 w-full md:w-[240px] h-10" 
            />
            <Select>
              <SelectTrigger className="bg-white border-slate-200 w-full md:w-[240px] h-10 text-slate-400">
                <SelectValue placeholder="-- Status --" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="active">Active</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium px-6 h-10 flex-1 md:flex-none">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            <Button variant="outline" className="border-slate-300 text-slate-700 font-medium px-6 h-10 flex-1 md:flex-none">
              <RotateCcw className="w-4 h-4 mr-2" />
              Clear
            </Button>
          </div>
        </div>

        {/* TABLE AREA */}
        <div className="pt-4">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-slate-200">
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-10">
                  NUM.
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-10">
                  DOMAIN
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-10">
                  STATUS
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-10 text-center">
                  MAIN
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-500 uppercase tracking-widest h-10 text-right pr-10">
                  ACTION
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="hover:bg-slate-50/50 border-b border-slate-100">
                <TableCell className="text-sm text-slate-600 font-medium">1</TableCell>
                <TableCell className="text-sm text-slate-500 font-medium">
                  <div className="flex items-center gap-3">
                    cong.printerval.com
                    <span className="bg-[#00cfe8] text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-tighter shadow-sm">
                      DEFAULT
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="bg-[#fff3e0] text-[#ff9f43] text-[10px] font-bold px-3 py-1 rounded uppercase tracking-tighter">
                    PENDING
                  </span>
                </TableCell>
                <TableCell className="text-center">
                  <Switch className="scale-75 data-[state=checked]:bg-[#7367f0]" />
                </TableCell>
                <TableCell className="text-right pr-4">
                  <Button className="bg-[#28c76f] hover:bg-[#28c76f]/90 text-white text-xs font-bold px-5 h-8 rounded shadow-sm">
                    Active
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      {/* --- FOOTER --- */}
      <div className="mt-4 text-xs text-slate-400 px-2 flex items-center gap-1">
        ©2021-2026 , made with <span className="text-red-500 animate-pulse">❤</span> by <span className="font-bold text-slate-500">Printerval</span>
      </div>
    </div>
  );
};

export default DomainManagement;