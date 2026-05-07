"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Printer,
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  Download,
  Search,
  Filter,
} from "lucide-react";

interface PrintOrder {
  id: string;
  orderNumber: string;
  customName: string;
  designName: string;
  quantity: number;
  printStatus: "ready" | "printing" | "completed" | "failed";
  fileFormat: string;
  createdDate: string;
  dueDate: string;
  size: string;
  price: number;
}

const printOrdersData: PrintOrder[] = [
  {
    id: "SPO001",
    orderNumber: "ORD-2026-8001",
    customName: "Nguyễn Văn A",
    designName: "Custom T-Shirt Design",
    quantity: 50,
    printStatus: "ready",
    fileFormat: "PDF",
    createdDate: "2026-03-30",
    dueDate: "2026-04-05",
    size: "A4",
    price: 450.00,
  },
  {
    id: "SPO002",
    orderNumber: "ORD-2026-8002",
    customName: "Trần Thị B",
    designName: "Business Card Set",
    quantity: 100,
    printStatus: "printing",
    fileFormat: "PNG",
    createdDate: "2026-03-31",
    dueDate: "2026-04-03",
    size: "90x50mm",
    price: 120.00,
  },
  {
    id: "SPO003",
    orderNumber: "ORD-2026-8003",
    customName: "Lê Văn C",
    designName: "Poster Collection",
    quantity: 25,
    printStatus: "completed",
    fileFormat: "PDF",
    createdDate: "2026-03-29",
    dueDate: "2026-04-02",
    size: "A3",
    price: 280.50,
  },
  {
    id: "SPO004",
    orderNumber: "ORD-2026-8004",
    customName: "Phạm Thị D",
    designName: "Banner Design",
    quantity: 10,
    printStatus: "completed",
    fileFormat: "JPG",
    createdDate: "2026-03-28",
    dueDate: "2026-04-01",
    size: "1000x500px",
    price: 350.00,
  },
  {
    id: "SPO005",
    orderNumber: "ORD-2026-8005",
    customName: "Hoàng Văn E",
    designName: "Flyer & Brochure",
    quantity: 75,
    printStatus: "ready",
    fileFormat: "PDF",
    createdDate: "2026-03-31",
    dueDate: "2026-04-06",
    size: "A5",
    price: 195.75,
  },
  {
    id: "SPO006",
    orderNumber: "ORD-2026-8006",
    customName: "Võ Thị F",
    designName: "Label Stickers",
    quantity: 200,
    printStatus: "failed",
    fileFormat: "SVG",
    createdDate: "2026-03-27",
    dueDate: "2026-03-31",
    size: "5x5cm",
    price: 89.99,
  },
  {
    id: "SPO007",
    orderNumber: "ORD-2026-8007",
    customName: "Dương Văn G",
    designName: "Magazine Cover",
    quantity: 30,
    printStatus: "printing",
    fileFormat: "PDF",
    createdDate: "2026-03-30",
    dueDate: "2026-04-04",
    size: "210x297mm",
    price: 520.00,
  },
  {
    id: "SPO008",
    orderNumber: "ORD-2026-8008",
    customName: "Tô Thị H",
    designName: "Package Box Design",
    quantity: 15,
    printStatus: "ready",
    fileFormat: "AI",
    createdDate: "2026-03-31",
    dueDate: "2026-04-07",
    size: "Custom",
    price: 650.00,
  },
];

const getPrintStatusIcon = (status: string) => {
  switch (status) {
    case "ready":
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case "printing":
      return <Clock className="w-4 h-4 text-blue-600" />;
    case "completed":
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case "failed":
      return <AlertTriangle className="w-4 h-4 text-red-600" />;
    default:
      return <Clock className="w-4 h-4" />;
  }
};

const getPrintStatusColor = (status: string) => {
  switch (status) {
    case "ready":
      return "bg-green-100 text-green-800";
    case "printing":
      return "bg-blue-100 text-blue-800";
    case "completed":
      return "bg-green-100 text-green-800";
    case "failed":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getFormatColor = (format: string) => {
  switch (format) {
    case "PDF":
      return "bg-red-100 text-red-800";
    case "PNG":
      return "bg-blue-100 text-blue-800";
    case "JPG":
      return "bg-yellow-100 text-yellow-800";
    case "SVG":
      return "bg-purple-100 text-purple-800";
    case "AI":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function SelfPrintOrders() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [rowsPerPage, setRowsPerPage] = useState("10");

  const filteredOrders = printOrdersData.filter((order) => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.designName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === "all" || order.printStatus === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const displayedOrders = filteredOrders.slice(0, parseInt(rowsPerPage));

  return (
    <div className="w-full">
      <Tabs defaultValue="all" className="w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Self-Print Orders</h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage customer self-print orders and designs
            </p>
          </div>
        </div>

        <TabsList className="grid w-full grid-cols-5 mb-6 bg-gray-100">
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="ready">Ready</TabsTrigger>
          <TabsTrigger value="printing">Printing</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="failed">Failed</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card className="p-6">
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[250px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by order, customer, design..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-[150px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="ready">Ready</SelectItem>
                    <SelectItem value="printing">Printing</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={rowsPerPage} onValueChange={setRowsPerPage}>
                  <SelectTrigger className="w-[130px]">
                    <SelectValue placeholder="Rows" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 rows</SelectItem>
                    <SelectItem value="10">10 rows</SelectItem>
                    <SelectItem value="20">20 rows</SelectItem>
                    <SelectItem value="50">50 rows</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Printer className="w-12 h-12 text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">No print orders found</p>
                <p className="text-gray-400 text-sm">
                  Try adjusting your filters or search terms
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-semibold">Order Number</TableHead>
                      <TableHead className="font-semibold">Customer</TableHead>
                      <TableHead className="font-semibold">Design</TableHead>
                      <TableHead className="font-semibold">Qty</TableHead>
                      <TableHead className="font-semibold">Format</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold">Created</TableHead>
                      <TableHead className="font-semibold">Due Date</TableHead>
                      <TableHead className="font-semibold">Price</TableHead>
                      <TableHead className="font-semibold">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {displayedOrders.map((order) => (
                      <TableRow key={order.id} className="border-b hover:bg-gray-50">
                        <TableCell className="font-medium text-gray-900">
                          <div className="flex items-center gap-2">
                            <Printer className="w-4 h-4 text-blue-600" />
                            {order.orderNumber}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-700">
                          {order.customName}
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {order.designName}
                        </TableCell>
                        <TableCell className="text-sm font-medium text-gray-900">
                          {order.quantity}
                        </TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getFormatColor(order.fileFormat)}`}>
                            {order.fileFormat}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getPrintStatusIcon(order.printStatus)}
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPrintStatusColor(order.printStatus)}`}>
                              {order.printStatus.charAt(0).toUpperCase() + order.printStatus.slice(1)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {order.createdDate}
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {order.dueDate}
                        </TableCell>
                        <TableCell className="text-sm font-medium text-gray-900">
                          ${order.price.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t pt-4">
              <p className="text-sm text-gray-600">
                Showing {displayedOrders.length} of {filteredOrders.length} orders
              </p>
              <Button variant="outline" disabled>
                Load More
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="ready" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Ready to print orders will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="printing" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Currently printing orders will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Completed print orders will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="failed" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Failed print orders will be displayed here</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
