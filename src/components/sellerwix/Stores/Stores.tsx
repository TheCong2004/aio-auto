"use client"

import React from "react"
import { 
  Search, 
  Filter, 
  RotateCcw, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Store,
  TrendingUp
} from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface StoreData {
  id: string
  storeName: string
  platform: "Shopify" | "WooCommerce" | "Custom"
  status: "Active" | "Inactive" | "Suspended"
  products: number
  orders: number
  revenue: string
  growth: string
  lastSync: string
}

export default function Stores() {
  const stores: StoreData[] = [
    {
      id: "STORE-001",
      storeName: "Premium Fashion Store",
      platform: "Shopify",
      status: "Active",
      products: 1250,
      orders: 3847,
      revenue: "$125,420",
      growth: "+18.5%",
      lastSync: "2 mins ago"
    },
    {
      id: "STORE-002",
      storeName: "Tech Gadgets Hub",
      platform: "WooCommerce",
      status: "Active",
      products: 856,
      orders: 2104,
      revenue: "$89,650",
      growth: "+12.3%",
      lastSync: "5 mins ago"
    },
    {
      id: "STORE-003",
      storeName: "Home & Living Co",
      platform: "Shopify",
      status: "Active",
      products: 2340,
      orders: 5621,
      revenue: "$234,890",
      growth: "+25.7%",
      lastSync: "1 min ago"
    },
    {
      id: "STORE-004",
      storeName: "Beauty Products Plus",
      platform: "Custom",
      status: "Inactive",
      products: 456,
      orders: 1203,
      revenue: "$45,320",
      growth: "-3.2%",
      lastSync: "2 hours ago"
    },
    {
      id: "STORE-005",
      storeName: "Sports Equipment Store",
      platform: "Shopify",
      status: "Active",
      products: 678,
      orders: 1845,
      revenue: "$78,540",
      growth: "+8.9%",
      lastSync: "3 mins ago"
    },
    {
      id: "STORE-006",
      storeName: "Vintage Collectibles",
      platform: "WooCommerce",
      status: "Suspended",
      products: 234,
      orders: 445,
      revenue: "$23,100",
      growth: "-12.4%",
      lastSync: "1 day ago"
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-50 text-green-700"
      case "Inactive":
        return "bg-gray-50 text-gray-700"
      case "Suspended":
        return "bg-red-50 text-red-700"
      default:
        return "bg-gray-50 text-gray-700"
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case "Shopify":
        return "bg-blue-50 text-blue-700"
      case "WooCommerce":
        return "bg-purple-50 text-purple-700"
      case "Custom":
        return "bg-orange-50 text-orange-700"
      default:
        return "bg-gray-50 text-gray-700"
    }
  }

  const getGrowthColor = (growth: string) => {
    const value = parseFloat(growth)
    if (value >= 15) return "text-green-600"
    if (value >= 0) return "text-blue-600"
    return "text-red-600"
  }

  return (
    <div className="w-full bg-[#fdfdfd] min-h-screen p-4 font-sans text-gray-500">
      
      {/* 1. Bộ lọc và Phân trang (Top Bar) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        
        {/* Bên trái: Ô tìm kiếm và Filter */}
        <div className="flex items-center gap-2 w-full md:w-[400px]">
          <div className="relative w-full">
            <Input 
              placeholder="Search Store Name, ID" 
              className="h-10 border-gray-200 focus-visible:ring-blue-500 rounded-lg pr-10"
            />
          </div>
          <Button variant="outline" size="icon" className="h-10 w-10 border-gray-200 shrink-0">
            <Filter size={18} className="text-gray-400" />
          </Button>
        </div>

        {/* Bên phải: Refresh, Rows per page, Pagination */}
        <div className="flex items-center gap-4 text-sm whitespace-nowrap self-end md:self-auto">
          <div className="flex items-center gap-3">
            <RotateCcw size={18} className="text-blue-500 cursor-pointer" />
            <span className="text-gray-600">Rows per page:</span>
            <Select defaultValue="100">
              <SelectTrigger className="h-9 w-[80px] border-gray-200">
                <SelectValue placeholder="100" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
                <SelectItem value="200">200</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <span className="text-gray-600">{stores.length} of {stores.length}</span>
          
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8 disabled:opacity-30" disabled>
              <ChevronLeft size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 disabled:opacity-30" disabled>
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>
      </div>

      {/* 2. Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <div className="flex items-center border-b border-gray-200">
          <TabsList className="bg-transparent h-auto p-0 gap-0">
            <TabsTrigger 
              value="all" 
              className="rounded-t-lg rounded-b-none border-x border-t border-transparent data-[state=active]:border-gray-200 data-[state=active]:border-t-blue-500 data-[state=active]:bg-white data-[state=active]:text-blue-500 px-6 py-2.5 text-sm font-medium transition-all"
            >
              All Stores
            </TabsTrigger>
            <TabsTrigger 
              value="active" 
              className="rounded-t-lg rounded-b-none border-x border-t border-transparent data-[state=active]:border-gray-200 data-[state=active]:border-t-blue-500 data-[state=active]:bg-white data-[state=active]:text-blue-500 px-6 py-2.5 text-sm font-medium transition-all"
            >
              Active
            </TabsTrigger>
            <TabsTrigger 
              value="inactive" 
              className="rounded-t-lg rounded-b-none border-x border-t border-transparent data-[state=active]:border-gray-200 data-[state=active]:border-t-blue-500 data-[state=active]:bg-white data-[state=active]:text-blue-500 px-6 py-2.5 text-sm font-medium transition-all"
            >
              Inactive
            </TabsTrigger>
          </TabsList>
          
          <Button variant="ghost" size="icon" className="h-10 w-10 text-gray-400 ml-2">
            <Plus size={18} />
          </Button>
        </div>

        {/* 3. Table */}
        <div className="bg-white border-x border-b">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-xs font-bold uppercase py-4">Store Name</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Platform</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Status</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4 text-center">Products</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4 text-center">Orders</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4 text-right">Revenue</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4 text-center">Growth</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Last Sync</TableHead>
              </TableRow>
            </TableHeader>
            
            <TableBody>
              {stores.length > 0 ? (
                stores.map((store) => (
                  <TableRow key={store.id} className="hover:bg-gray-50/50 border-b">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Store size={16} className="text-gray-400" />
                        <div>
                          <p className="font-medium text-xs text-gray-700">{store.storeName}</p>
                          <p className="text-xs text-gray-400">{store.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-block px-3 py-1 rounded-md text-xs font-medium ${getPlatformColor(store.platform)}`}>
                        {store.platform}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-block px-3 py-1 rounded-md text-xs font-medium ${getStatusColor(store.status)}`}>
                        {store.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-center text-gray-600 font-medium">{store.products.toLocaleString()}</TableCell>
                    <TableCell className="text-xs text-center text-gray-600 font-medium">{store.orders.toLocaleString()}</TableCell>
                    <TableCell className="text-xs text-right text-gray-700 font-semibold">{store.revenue}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 justify-center">
                        <TrendingUp size={14} className={getGrowthColor(store.growth)} />
                        <span className={`text-xs font-semibold ${getGrowthColor(store.growth)}`}>
                          {store.growth}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-gray-500">{store.lastSync}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-[400px] text-center border-none">
                    <div className="flex flex-col items-center justify-center text-gray-300">
                      <div className="w-20 h-20 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center mb-2">
                        <Search size={32} strokeWidth={1} />
                      </div>
                      <p className="text-sm">No stores found</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Tabs>
    </div>
  )
}
