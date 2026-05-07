"use client"

import React from "react"
import { 
  Search, 
  Filter, 
  RotateCcw, 
  Plus, 
  ChevronLeft, 
  ChevronRight 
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

interface Ticket {
  id: string
  summary: string
  orderNames: string
  state: "Open" | "In Progress" | "Resolved" | "Closed"
  type: "Bug" | "Feature" | "Support" | "Enhancement"
  priority: "Low" | "Medium" | "High" | "Critical"
  attachments: number
  reporter: string
}

export default function Tickets() {
  const tickets: Ticket[] = [
    {
      id: "TKT-001",
      summary: "Shipping label printing issue",
      orderNames: "ORD-2024-001, ORD-2024-002",
      state: "Open",
      type: "Bug",
      priority: "High",
      attachments: 2,
      reporter: "John Smith"
    },
    {
      id: "TKT-002",
      summary: "Add bulk order export feature",
      orderNames: "ORD-2024-003",
      state: "In Progress",
      type: "Feature",
      priority: "Medium",
      attachments: 1,
      reporter: "Sarah Johnson"
    },
    {
      id: "TKT-003",
      summary: "Inventory sync delay",
      orderNames: "ORD-2024-004, ORD-2024-005",
      state: "Resolved",
      type: "Bug",
      priority: "Critical",
      attachments: 3,
      reporter: "Mike Chen"
    },
    {
      id: "TKT-004",
      summary: "API rate limit documentation",
      orderNames: "ORD-2024-006",
      state: "Open",
      type: "Enhancement",
      priority: "Low",
      attachments: 0,
      reporter: "Emily Rodriguez"
    },
    {
      id: "TKT-005",
      summary: "Customer dashboard performance",
      orderNames: "ORD-2024-007, ORD-2024-008",
      state: "In Progress",
      type: "Enhancement",
      priority: "High",
      attachments: 2,
      reporter: "David Park"
    },
  ]

  const getStateColor = (state: string) => {
    switch (state) {
      case "Open":
        return "bg-blue-50 text-blue-700"
      case "In Progress":
        return "bg-yellow-50 text-yellow-700"
      case "Resolved":
        return "bg-green-50 text-green-700"
      case "Closed":
        return "bg-gray-50 text-gray-700"
      default:
        return "bg-gray-50 text-gray-700"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Bug":
        return "bg-red-50 text-red-700"
      case "Feature":
        return "bg-purple-50 text-purple-700"
      case "Support":
        return "bg-blue-50 text-blue-700"
      case "Enhancement":
        return "bg-green-50 text-green-700"
      default:
        return "bg-gray-50 text-gray-700"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Low":
        return "text-green-600"
      case "Medium":
        return "text-blue-600"
      case "High":
        return "text-orange-600"
      case "Critical":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }
  return (
    <div className="w-full bg-[#fdfdfd] min-h-screen p-4 font-sans text-gray-500">
      
      {/* 1. Bộ lọc và Phân trang (Top Bar) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        
        {/* Bên trái: Ô tìm kiếm và Filter */}
        <div className="flex items-center gap-2 w-full md:w-[400px]">
          <div className="relative w-full">
            <Input 
              placeholder="Search ID, Summary" 
              className="h-10 border-gray-200 focus-visible:ring-orange-500 rounded-lg pr-10"
            />
          </div>
          <Button variant="outline" size="icon" className="h-10 w-10 border-gray-200 shrink-0">
            <Filter size={18} className="text-gray-400" />
          </Button>
        </div>

        {/* Bên phải: Refresh, Rows per page, Pagination */}
        <div className="flex items-center gap-4 text-sm whitespace-nowrap self-end md:self-auto">
          <div className="flex items-center gap-3">
            <RotateCcw size={18} className="text-orange-500 cursor-pointer" />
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
          
          <span className="text-gray-600">{tickets.length} of {tickets.length}</span>
          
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

      {/* 2. Tabs: Chỉnh style để có viền cam phía trên giống mẫu */}
      <Tabs defaultValue="all" className="w-full">
        <div className="flex items-center border-b border-gray-200">
          <TabsList className="bg-transparent h-auto p-0 gap-0">
            <TabsTrigger 
              value="all" 
              className="rounded-t-lg rounded-b-none border-x border-t border-transparent data-[state=active]:border-gray-200 data-[state=active]:border-t-orange-500 data-[state=active]:bg-white data-[state=active]:text-orange-500 px-6 py-2.5 text-sm font-medium transition-all"
            >
              All
            </TabsTrigger>
          </TabsList>
          
          <Button variant="ghost" size="icon" className="h-10 w-10 text-gray-400 ml-2">
            <Plus size={18} />
          </Button>
        </div>

        {/* 3. Table: Header chuẩn theo ảnh */}
        <div className="bg-white border-x border-b">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[100px] text-xs font-bold uppercase py-4">ID</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Summary</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Order Names</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">State</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Type</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Priority</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Attachments</TableHead>
                <TableHead className="text-xs font-bold uppercase py-4">Reporter</TableHead>
              </TableRow>
            </TableHeader>
            
            <TableBody>
              {tickets.length > 0 ? (
                tickets.map((ticket) => (
                  <TableRow key={ticket.id} className="hover:bg-gray-50/50 border-b">
                    <TableCell className="font-medium text-xs text-gray-700">{ticket.id}</TableCell>
                    <TableCell className="text-xs text-gray-600 max-w-xs truncate">{ticket.summary}</TableCell>
                    <TableCell className="text-xs text-gray-600 max-w-sm truncate">{ticket.orderNames}</TableCell>
                    <TableCell>
                      <span className={`inline-block px-3 py-1 rounded-md text-xs font-medium ${getStateColor(ticket.state)}`}>
                        {ticket.state}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-block px-3 py-1 rounded-md text-xs font-medium ${getTypeColor(ticket.type)}`}>
                        {ticket.type}
                      </span>
                    </TableCell>
                    <TableCell className={`text-xs font-semibold ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </TableCell>
                    <TableCell className="text-xs text-center text-gray-600">{ticket.attachments}</TableCell>
                    <TableCell className="text-xs text-gray-600">{ticket.reporter}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-[400px] text-center border-none">
                    <div className="flex flex-col items-center justify-center text-gray-300">
                      <div className="w-20 h-20 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center mb-2">
                        <Search size={32} strokeWidth={1} />
                      </div>
                      <p className="text-sm">No tickets found</p>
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