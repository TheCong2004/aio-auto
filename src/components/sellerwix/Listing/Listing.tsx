"use client"

import React from "react"
import { 
  Search, 
  Filter, 
  RotateCcw, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Package,
  Star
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

interface Product {
  id: string
  productName: string
  sku: string
  category: string
  stock: number
  price: string
  status: "Active" | "Inactive" | "Out of Stock"
  rating: number
  reviews: number
  created: string
  vendor: string
}

export default function Listing() {
  const products: Product[] = [
    {
      id: "PRD-001",
      productName: "Premium Wireless Headphones",
      sku: "WH-1000XM4",
      category: "Electronics",
      stock: 145,
      price: "$349.99",
      status: "Active",
      rating: 4.8,
      reviews: 2340,
      created: "2025-01-15",
      vendor: "TechStore"
    },
    {
      id: "PRD-002",
      productName: "Organic Cotton T-Shirt",
      sku: "TSH-ORG-001",
      category: "Apparel",
      stock: 567,
      price: "$24.99",
      status: "Active",
      rating: 4.5,
      reviews: 892,
      created: "2025-02-10",
      vendor: "FashionHub"
    },
    {
      id: "PRD-003",
      productName: "Stainless Steel Water Bottle",
      sku: "BOT-SS-500",
      category: "Accessories",
      stock: 0,
      price: "$34.99",
      status: "Out of Stock",
      rating: 4.7,
      reviews: 1250,
      created: "2025-01-20",
      vendor: "LifeStyle Co"
    },
    {
      id: "PRD-004",
      productName: "USB-C Fast Charger",
      sku: "CHG-USB-65W",
      category: "Electronics",
      stock: 234,
      price: "$45.99",
      status: "Active",
      rating: 4.6,
      reviews: 1567,
      created: "2025-02-05",
      vendor: "TechStore"
    },
    {
      id: "PRD-005",
      productName: "Vintage Coffee Mug",
      sku: "MUG-VNT-001",
      category: "Home & Kitchen",
      stock: 8,
      price: "$12.99",
      status: "Inactive",
      rating: 4.3,
      reviews: 245,
      created: "2025-01-25",
      vendor: "Artisan Goods"
    },
    {
      id: "PRD-006",
      productName: "Yoga Mat Premium",
      sku: "YGM-PRE-001",
      category: "Sports",
      stock: 89,
      price: "$59.99",
      status: "Active",
      rating: 4.9,
      reviews: 3210,
      created: "2025-02-01",
      vendor: "FitLife"
    },
    {
      id: "PRD-007",
      productName: "Smart Watch Fitness",
      sku: "SWT-FIT-001",
      category: "Electronics",
      stock: 0,
      price: "$199.99",
      status: "Out of Stock",
      rating: 4.7,
      reviews: 2890,
      created: "2025-01-10",
      vendor: "TechStore"
    },
    {
      id: "PRD-008",
      productName: "Bamboo Cutting Board Set",
      sku: "CBD-BM-003",
      category: "Home & Kitchen",
      stock: 156,
      price: "$39.99",
      status: "Active",
      rating: 4.4,
      reviews: 678,
      created: "2025-02-08",
      vendor: "KitchenMaster"
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-50 text-green-700"
      case "Inactive":
        return "bg-gray-50 text-gray-700"
      case "Out of Stock":
        return "bg-red-50 text-red-700"
      default:
        return "bg-gray-50 text-gray-700"
    }
  }

  const getStockColor = (stock: number) => {
    if (stock === 0) return "text-red-600"
    if (stock < 50) return "text-orange-600"
    return "text-green-600"
  }

  const getRatingColor = (rating: number) => {
    if (rating >= 4.7) return "text-yellow-500"
    if (rating >= 4.0) return "text-yellow-400"
    return "text-gray-400"
  }

  return (
    <div className="w-full bg-[#fdfdfd] min-h-screen p-4 font-sans text-gray-500">
      
      {/* 1. Bộ lọc và Phân trang (Top Bar) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        
        {/* Bên trái: Ô tìm kiếm và Filter */}
        <div className="flex items-center gap-2 w-full md:w-[400px]">
          <div className="relative w-full">
            <Input 
              placeholder="Search Product, SKU, ID" 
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
          
          <span className="text-gray-600">{products.length} of {products.length}</span>
          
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
              All Products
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
              Out of Stock
            </TabsTrigger>
            <TabsTrigger 
              value="low-stock" 
              className="rounded-t-lg rounded-b-none border-x border-t border-transparent data-[state=active]:border-gray-200 data-[state=active]:border-t-blue-500 data-[state=active]:bg-white data-[state=active]:text-blue-500 px-6 py-2.5 text-sm font-medium transition-all"
            >
              Low Stock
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
                <TableHead className="text-xs font-bold uppercase py-4">Product Name</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">SKU</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Category</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4 text-center">Stock</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4 text-right">Price</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Status</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Rating</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Vendor</TableHead>
              </TableRow>
            </TableHeader>
            
            <TableBody>
              {products.length > 0 ? (
                products.map((product) => (
                  <TableRow key={product.id} className="hover:bg-gray-50/50 border-b">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Package size={16} className="text-gray-400" />
                        <div>
                          <p className="font-medium text-xs text-gray-700">{product.productName}</p>
                          <p className="text-xs text-gray-400">{product.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs font-medium text-gray-700">{product.sku}</TableCell>
                    <TableCell className="text-xs text-gray-600">{product.category}</TableCell>
                    <TableCell>
                      <div className="text-xs text-center font-semibold">
                        <span className={getStockColor(product.stock)}>{product.stock}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-right font-semibold text-gray-700">{product.price}</TableCell>
                    <TableCell>
                      <span className={`inline-block px-3 py-1 rounded-md text-xs font-medium ${getStatusColor(product.status)}`}>
                        {product.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Star size={14} className={getRatingColor(product.rating)} fill="currentColor" />
                        <span className="text-xs font-medium text-gray-700">{product.rating}</span>
                        <span className="text-xs text-gray-400">({product.reviews})</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">{product.vendor}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-[400px] text-center border-none">
                    <div className="flex flex-col items-center justify-center text-gray-300">
                      <div className="w-20 h-20 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center mb-2">
                        <Search size={32} strokeWidth={1} />
                      </div>
                      <p className="text-sm">No products found</p>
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
