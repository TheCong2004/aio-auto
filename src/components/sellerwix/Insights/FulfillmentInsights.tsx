"use client"

import React from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Filter, ChevronLeft, ChevronRight, AlertTriangle, Clock, Truck, Package } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function FulfillmentInsights() {
  return (
    <div className="w-full space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 border-none relative overflow-hidden">
          <div className="flex flex-col h-full justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-90">Total Orders</p>
              <h2 className="text-4xl font-bold my-1">1,240</h2>
            </div>
            <p className="text-[11px] opacity-90">This month</p>
          </div>
          <Package className="absolute top-4 right-4 opacity-40" size={40} />
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 border-none relative overflow-hidden">
          <div className="flex flex-col h-full justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-90">Fulfillment Rate</p>
              <h2 className="text-4xl font-bold my-1">98.5%</h2>
            </div>
            <p className="text-[11px] opacity-90">On-time delivery</p>
          </div>
          <Truck className="absolute top-4 right-4 opacity-40" size={40} />
        </Card>

        <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white p-4 border-none relative overflow-hidden">
          <div className="flex flex-col h-full justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-90">Avg. Fulfillment Time</p>
              <h2 className="text-4xl font-bold my-1">2.3 days</h2>
            </div>
            <p className="text-[11px] opacity-90">Processing to shipment</p>
          </div>
          <Clock className="absolute top-4 right-4 opacity-40" size={40} />
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white p-4 border-none relative overflow-hidden">
          <div className="flex flex-col h-full justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-90">Failed Orders</p>
              <h2 className="text-4xl font-bold my-1">12</h2>
            </div>
            <p className="text-[11px] opacity-90">Pending resolution</p>
          </div>
          <AlertTriangle className="absolute top-4 right-4 opacity-40" size={40} />
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2 w-1/3">
          <div className="relative w-full">
            <Input 
              placeholder="Search Order ID, SKU" 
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

      {/* Orders Table */}
      <Card className="border-gray-100">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-b">
              <TableHead className="w-12"><Checkbox className="border-gray-300" /></TableHead>
              <TableHead className="text-[11px] font-bold uppercase text-gray-400">Order ID</TableHead>
              <TableHead className="text-[11px] font-bold uppercase text-gray-400 text-center">Items</TableHead>
              <TableHead className="text-[11px] font-bold uppercase text-gray-400 text-center">Status</TableHead>
              <TableHead className="text-[11px] font-bold uppercase text-gray-400 text-center">Fulfillment %</TableHead>
              <TableHead className="text-[11px] font-bold uppercase text-gray-400 text-center">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell colSpan={6} className="h-48 text-center">
                <div className="flex flex-col items-center justify-center opacity-20">
                  <Package size={32} className="mb-2" />
                  <p className="text-sm">No orders to display</p>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
