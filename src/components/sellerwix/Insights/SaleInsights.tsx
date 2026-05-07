"use client"

import React from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Filter, ChevronLeft, ChevronRight, TrendingUp, ShoppingCart, DollarSign, BarChart3 } from "lucide-react"

export default function SaleInsights() {
  return (
    <div className="w-full space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-4 border-none relative overflow-hidden">
          <div className="flex flex-col h-full justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-90">Total Revenue</p>
              <h2 className="text-4xl font-bold my-1">$45,230</h2>
            </div>
            <p className="text-[11px] opacity-90">+12% this month</p>
          </div>
          <DollarSign className="absolute top-4 right-4 opacity-40" size={40} />
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-4 border-none relative overflow-hidden">
          <div className="flex flex-col h-full justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-90">Total Orders</p>
              <h2 className="text-4xl font-bold my-1">1,832</h2>
            </div>
            <p className="text-[11px] opacity-90">+8% this month</p>
          </div>
          <ShoppingCart className="absolute top-4 right-4 opacity-40" size={40} />
        </Card>

        <Card className="bg-gradient-to-br from-cyan-500 to-cyan-600 text-white p-4 border-none relative overflow-hidden">
          <div className="flex flex-col h-full justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-90">Avg. Order Value</p>
              <h2 className="text-4xl font-bold my-1">$24.70</h2>
            </div>
            <p className="text-[11px] opacity-90">+2.3% vs last month</p>
          </div>
          <BarChart3 className="absolute top-4 right-4 opacity-40" size={40} />
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 border-none relative overflow-hidden">
          <div className="flex flex-col h-full justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-90">Conversion Rate</p>
              <h2 className="text-4xl font-bold my-1">3.8%</h2>
            </div>
            <p className="text-[11px] opacity-90">+0.5% this month</p>
          </div>
          <TrendingUp className="absolute top-4 right-4 opacity-40" size={40} />
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2 w-1/3">
          <div className="relative w-full">
            <Input 
              placeholder="Search Product, OrderID" 
              className="pl-3 pr-10 border-gray-200 h-9 text-sm"
            />
          </div>
          <Button variant="outline" size="icon" className="h-9 w-9 border-gray-200">
            <Filter size={16} className="text-gray-400" />
          </Button>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>0 of 0</span>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8 disabled:opacity-30" disabled>
              <ChevronLeft size={16} />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 disabled:opacity-30" disabled>
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      </div>

      {/* Sales Table */}
      <Card className="border-gray-100">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-b">
              <TableHead className="w-12"><Checkbox className="border-gray-300" /></TableHead>
              <TableHead className="text-[11px] font-bold uppercase text-gray-400">Product</TableHead>
              <TableHead className="text-[11px] font-bold uppercase text-gray-400 text-center">Quantity Sold</TableHead>
              <TableHead className="text-[11px] font-bold uppercase text-gray-400 text-center">Revenue</TableHead>
              <TableHead className="text-[11px] font-bold uppercase text-gray-400 text-center">Avg Price</TableHead>
              <TableHead className="text-[11px] font-bold uppercase text-gray-400 text-center">Date Range</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell colSpan={6} className="h-48 text-center">
                <div className="flex flex-col items-center justify-center opacity-20">
                  <ShoppingCart size={32} className="mb-2" />
                  <p className="text-sm">No sales data to display</p>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
